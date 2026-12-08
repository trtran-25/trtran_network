(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function parseIPv4(ipStr) {
    if (typeof ipStr !== 'string') return null;
    var parts = ipStr.trim().split('.');
    if (parts.length !== 4) return null;
    var nums = [];
    for (var i = 0; i < 4; i++) {
      if (!/^\d+$/.test(parts[i])) return null;
      var n = Number(parts[i]);
      if (n < 0 || n > 255) return null;
      nums.push(n);
    }
    return (((nums[0] << 24) | (nums[1] << 16) | (nums[2] << 8) | nums[3]) >>> 0);
  }

  function intToIPv4(n) {
    return [
      (n >>> 24) & 255,
      (n >>> 16) & 255,
      (n >>> 8) & 255,
      n & 255
    ].join('.');
  }

  function intToBinaryOctets(n) {
    var bin = (n >>> 0).toString(2).padStart(32, '0');
    return [bin.slice(0, 8), bin.slice(8, 16), bin.slice(16, 24), bin.slice(24, 32)];
  }

  function prefixToMaskInt(prefix) {
    if (prefix <= 0) return 0;
    if (prefix >= 32) return 0xffffffff >>> 0;
    return (0xffffffff << (32 - prefix)) >>> 0;
  }

  function classifyIP(ipInt) {
    var o1 = (ipInt >>> 24) & 255;
    var o2 = (ipInt >>> 16) & 255;
    if (o1 === 10) return 'Private IP (RFC 1918 Lớp A — Nội bộ doanh nghiệp)';
    if (o1 === 172 && o2 >= 16 && o2 <= 31) return 'Private IP (RFC 1918 Lớp B — Nội bộ trường học/Docker)';
    if (o1 === 192 && o2 === 168) return 'Private IP (RFC 1918 Lớp C — Nội bộ gia đình/Lab)';
    if (o1 === 127) return 'Loopback (127.0.0.0/8 — Kiểm tra card mạng cục bộ)';
    if (o1 === 169 && o2 === 254) return 'APIPA (169.254.0.0/16 — Lỗi không xin được DHCP)';
    if (o1 >= 224 && o1 <= 239) return 'Multicast (224.0.0.0/4)';
    return 'Public IP (Địa chỉ định tuyến được trên Internet)';
  }

  function calculateSubnet(ipStr, prefix) {
    var ipInt = parseIPv4(ipStr);
    if (ipInt === null) return null;
    prefix = Math.max(8, Math.min(30, Number(prefix)));
    var maskInt = prefixToMaskInt(prefix);
    var wildcardInt = (~maskInt) >>> 0;
    var netInt = (ipInt & maskInt) >>> 0;
    var bcastInt = (netInt | wildcardInt) >>> 0;
    var totalIPs = Math.pow(2, 32 - prefix);
    var usableHosts = Math.max(0, totalIPs - 2);
    var firstHostInt = (netInt + 1) >>> 0;
    var lastHostInt = (bcastInt - 1) >>> 0;

    return {
      ipStr: intToIPv4(ipInt),
      ipInt: ipInt,
      prefix: prefix,
      maskInt: maskInt,
      maskStr: intToIPv4(maskInt),
      wildcardStr: intToIPv4(wildcardInt),
      netInt: netInt,
      netStr: intToIPv4(netInt),
      bcastInt: bcastInt,
      bcastStr: intToIPv4(bcastInt),
      firstHostStr: intToIPv4(firstHostInt),
      lastHostStr: intToIPv4(lastHostInt),
      totalIPs: totalIPs,
      usableHosts: usableHosts,
      ipType: classifyIP(ipInt)
    };
  }

  function buildMagicNumberExplanation(res) {
    var p = res.prefix;
    var maskOctets = res.maskStr.split('.').map(Number);
    var ipOctets = res.ipStr.split('.').map(Number);
    var interestingIdx = 3;
    for (var i = 0; i < 4; i++) {
      if (maskOctets[i] !== 255) {
        interestingIdx = i;
        break;
      }
    }
    var octetVal = maskOctets[interestingIdx];
    var blockSize = 256 - octetVal;
    var targetVal = ipOctets[interestingIdx];
    var startBlock = Math.floor(targetVal / blockSize) * blockSize;
    var endBlock = startBlock + blockSize - 1;

    var neighbors = [];
    for (var k = 0; k < 4; k++) {
      var s = k * blockSize;
      if (s < 256) {
        neighbors.push('<code>.' + s + ' – .' + (s + blockSize - 1) + '</code>');
      }
    }

    return (
      '<ol style="margin:8px 0 0;padding-left:20px;">' +
      '<li><strong>Bước 1 — Đổi <code>/' + p + '</code> sang Subnet Mask:</strong> ' + p + ' bit 1 tương ứng với <code>' + res.maskStr + '</code>. Octet thứ <strong>' + (interestingIdx + 1) + '</strong> (giá trị <code>' + octetVal + '</code>) là "Octet thú vị" quyết định ranh giới mạng.</li>' +
      '<li><strong>Bước 2 — Tính Bước nhảy (Magic Number):</strong> Lấy <code>256 - ' + octetVal + ' = <strong>' + blockSize + '</strong></code>. Mọi mạng con ở Octet thứ ' + (interestingIdx + 1) + ' chia hết cho ' + blockSize + ': ' + neighbors.join(', ') + '...</li>' +
      '<li><strong>Bước 3 — Khoanh vùng số <code>' + targetVal + '</code>:</strong> Giá trị <code>' + targetVal + '</code> nằm trong khoảng <code><strong>' + startBlock + '</strong> đến <strong>' + endBlock + '</strong></code>.</li>' +
      '<li><strong>Bước 4 — Đọc đáp án:</strong> Network ID là <code>' + res.netStr + '</code>, Broadcast là <code>' + res.bcastStr + '</code>, số máy dùng được = <code>2^' + (32 - p) + ' - 2 = ' + res.usableHosts.toLocaleString('vi-VN') + '</code> máy (từ <code>' + res.firstHostStr + '</code> đến <code>' + res.lastHostStr + '</code>).</li>' +
      '</ol>'
    );
  }

  var toolState = {
    tab: 'analyzer',
    ip: '192.168.1.75',
    prefix: 26,
    vlsmBase: '192.168.10.0',
    vlsmPrefix: 24,
    vlsmDepts: [
      { name: 'Phòng Kỹ thuật (VLAN 20)', hosts: 55 },
      { name: 'Phòng Kế toán (VLAN 10)', hosts: 25 },
      { name: 'Phòng Hành chính (VLAN 30)', hosts: 12 },
      { name: 'Link Router WAN P2P', hosts: 2 }
    ],
    quizProblem: null,
    quizResultHtml: ''
  };

  function generateQuizProblem() {
    var prefixes = [21, 22, 23, 25, 26, 27, 28, 29];
    var prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    var o1 = [192, 172, 10][Math.floor(Math.random() * 3)];
    var o2 = o1 === 192 ? 168 : (o1 === 172 ? 16 : Math.floor(Math.random() * 10));
    var o3 = Math.floor(Math.random() * 20) + 1;
    var o4 = Math.floor(Math.random() * 240) + 5;
    var ipStr = o1 + '.' + o2 + '.' + o3 + '.' + o4;
    var solution = calculateSubnet(ipStr, prefix);
    toolState.quizProblem = { ipStr: ipStr, prefix: prefix, solution: solution };
    toolState.quizResultHtml = '';
  }

  function renderAnalyzer() {
    var res = calculateSubnet(toolState.ip, toolState.prefix);
    var errorHtml = '';
    if (!res) {
      errorHtml = '<div class="mistakes-box" style="margin-top:12px;"><h4>Địa chỉ IPv4 không hợp lệ!</h4><p>Hãy nhập đúng định dạng 4 số từ 0–255 ngăn cách bởi dấu chấm, ví dụ <code>192.168.1.75</code>.</p></div>';
    }

    var optionsHtml = '';
    for (var p = 8; p <= 30; p++) {
      optionsHtml += '<option value="' + p + '"' + (p === Number(toolState.prefix) ? ' selected' : '') + '>/' + p + ' (' + intToIPv4(prefixToMaskInt(p)) + ')</option>';
    }

    var binaryHtml = '';
    var resultHtml = '';
    if (res) {
      var ipOctetsBin = intToBinaryOctets(res.ipInt);
      var maskOctetsBin = intToBinaryOctets(res.maskInt);
      var ipOctetsDec = res.ipStr.split('.');
      var bitIndex = 0;

      binaryHtml = '<div class="binary-octets-grid">';
      for (var o = 0; o < 4; o++) {
        var bitsRow = '';
        for (var b = 0; b < 8; b++) {
          var isNet = bitIndex < res.prefix;
          bitsRow += '<span class="bit-cell ' + (isNet ? 'net-bit' : 'host-bit') + '">' + ipOctetsBin[o][b] + '</span>';
          bitIndex++;
        }
        binaryHtml += (
          '<div class="octet-box">' +
          '<div style="font-size:12px;color:var(--text-muted);font-weight:700;">Octet ' + (o + 1) + ': <code>' + ipOctetsDec[o] + '</code></div>' +
          '<div class="bit-row">' + bitsRow + '</div>' +
          '<div style="font-size:11px;color:var(--text-muted);margin-top:5px;">Mask: ' + maskOctetsBin[o] + '</div>' +
          '</div>'
        );
      }
      binaryHtml += '</div>';

      resultHtml = (
        '<div class="stats-grid" style="margin-top:16px;">' +
          '<div class="stat-card"><div class="stat-label">Network ID (Địa chỉ mạng)</div><div class="stat-value" style="font-size:20px;color:var(--accent);">' + res.netStr + '/' + res.prefix + '</div><div class="stat-sub">IP đầu tiên của khối (không gán PC)</div></div>' +
          '<div class="stat-card"><div class="stat-label">Broadcast IP (Quảng bá)</div><div class="stat-value" style="font-size:20px;color:var(--warning);">' + res.bcastStr + '</div><div class="stat-sub">IP cuối cùng của khối (không gán PC)</div></div>' +
          '<div class="stat-card"><div class="stat-label">Dải Host Dùng Được</div><div class="stat-value" style="font-size:16px;color:var(--success);">' + res.firstHostStr + '<br>→ ' + res.lastHostStr + '</div><div class="stat-sub">Tổng: <strong>' + res.usableHosts.toLocaleString('vi-VN') + '</strong> máy</div></div>' +
          '<div class="stat-card"><div class="stat-label">Wildcard Mask (OSPF / ACL)</div><div class="stat-value" style="font-size:20px;color:var(--purple);">' + res.wildcardStr + '</div><div class="stat-sub">Mask: <code>' + res.maskStr + '</code></div></div>' +
        '</div>' +
        '<div class="card card-compact" style="margin-bottom:14px;">' +
          '<strong>Phân loại IP:</strong> <span class="badge badge-blue">' + escapeHtml(res.ipType) + '</span>' +
          '<p style="margin:10px 0 4px;font-size:13.5px;color:var(--text-secondary);"><strong>Mạng bit nhị phân 32-bit</strong> (<span style="color:var(--accent);font-weight:700;">Xanh = ' + res.prefix + ' bit Mạng</span> | <span style="color:var(--warning);font-weight:700;">Cam = ' + (32 - res.prefix) + ' bit Host</span>):</p>' +
          binaryHtml +
        '</div>' +
        '<div class="analogy-box" style="margin:0;">' +
          '<h4>Cách tự tính bằng tay với phương pháp "Bước Nhảy"</h4>' +
          buildMagicNumberExplanation(res) +
        '</div>'
      );
    }

    return (
      '<div class="card">' +
        '<h3 style="margin-top:0;">Phân tích & Trực quan hóa Subnet IPv4</h3>' +
        '<p style="color:var(--text-secondary);margin-top:4px;">Nhập bất kỳ địa chỉ IP và CIDR nào để xem ngay Network ID, Broadcast, Wildcard Mask và lời giải từng bước bằng tiếng Việt.</p>' +
        '<div style="display:grid;grid-template-columns:1.2fr 1fr auto;gap:12px;align-items:end;margin-top:12px;">' +
          '<div><label style="font-size:13px;font-weight:600;">Địa chỉ IPv4</label><input id="subnet-ip-input" class="form-input" value="' + escapeHtml(toolState.ip) + '" placeholder="192.168.1.75"></div>' +
          '<div><label style="font-size:13px;font-weight:600;">Prefix / Subnet Mask</label><select id="subnet-prefix-select" class="form-select">' + optionsHtml + '</select></div>' +
          '<button id="subnet-calc-btn" class="btn btn-primary">Tính ngay</button>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
          '<span style="font-size:12.5px;color:var(--text-muted);align-self:center;">Ví dụ nhanh:</span>' +
          '<button class="btn btn-secondary btn-sm subnet-preset" data-ip="192.168.1.75" data-prefix="26">192.168.1.75/26</button>' +
          '<button class="btn btn-secondary btn-sm subnet-preset" data-ip="172.16.4.19" data-prefix="28">172.16.4.19/28</button>' +
          '<button class="btn btn-secondary btn-sm subnet-preset" data-ip="10.0.15.200" data-prefix="21">10.0.15.200/21</button>' +
          '<button class="btn btn-secondary btn-sm subnet-preset" data-ip="203.0.113.2" data-prefix="30">203.0.113.2/30 (WAN)</button>' +
        '</div>' +
        errorHtml +
      '</div>' +
      resultHtml
    );
  }

  function computeVLSM() {
    var base = calculateSubnet(toolState.vlsmBase, toolState.vlsmPrefix);
    if (!base) return { error: 'Địa chỉ mạng gốc VLSM không hợp lệ.' };

    var sorted = toolState.vlsmDepts
      .map(function (d, idx) { return { idx: idx, name: d.name || ('Phòng ' + (idx + 1)), hosts: Math.max(1, parseInt(d.hosts, 10) || 1) }; })
      .sort(function (a, b) { return b.hosts - a.hosts; });

    var cursor = base.netInt;
    var limitEnd = base.bcastInt;
    var rows = [];
    var overflow = false;

    for (var i = 0; i < sorted.length; i++) {
      var dept = sorted[i];
      var hostBits = 2;
      while ((Math.pow(2, hostBits) - 2) < dept.hosts && hostBits < 24) {
        hostBits++;
      }
      var prefix = 32 - hostBits;
      var blockSize = Math.pow(2, hostBits);
      var maskStr = intToIPv4(prefixToMaskInt(prefix));
      // Align cursor to blockSize boundary
      if (cursor % blockSize !== 0) {
        cursor = (Math.floor(cursor / blockSize) + 1) * blockSize;
      }
      var netInt = cursor >>> 0;
      var bcastInt = (netInt + blockSize - 1) >>> 0;
      if (bcastInt > limitEnd || netInt < base.netInt) {
        overflow = true;
        rows.push({
          name: dept.name,
          needed: dept.hosts,
          error: 'Không đủ chỗ trong mạng gốc /' + base.prefix + '!'
        });
      } else {
        rows.push({
          name: dept.name,
          needed: dept.hosts,
          prefix: prefix,
          maskStr: maskStr,
          netStr: intToIPv4(netInt),
          firstStr: intToIPv4((netInt + 1) >>> 0),
          lastStr: intToIPv4((bcastInt - 1) >>> 0),
          bcastStr: intToIPv4(bcastInt),
          usable: blockSize - 2
        });
        cursor = (bcastInt + 1) >>> 0;
      }
    }
    return { base: base, rows: rows, overflow: overflow };
  }

  function renderVLSM() {
    var prefixOpts = '';
    for (var p = 16; p <= 28; p++) {
      prefixOpts += '<option value="' + p + '"' + (p === Number(toolState.vlsmPrefix) ? ' selected' : '') + '>/' + p + '</option>';
    }

    var deptRowsHtml = toolState.vlsmDepts.map(function (d, idx) {
      return (
        '<div style="display:grid;grid-template-columns:1.5fr 1fr auto;gap:10px;margin-bottom:8px;">' +
          '<input class="form-input vlsm-dept-name" data-idx="' + idx + '" value="' + escapeHtml(d.name) + '" placeholder="Tên phòng ban">' +
          '<input class="form-input vlsm-dept-hosts" data-idx="' + idx + '" type="number" min="1" max="65000" value="' + d.hosts + '" placeholder="Số máy">' +
          '<button class="btn btn-secondary btn-sm vlsm-remove-btn" data-idx="' + idx + '"' + (toolState.vlsmDepts.length <= 1 ? ' disabled' : '') + '>Xóa</button>' +
        '</div>'
      );
    }).join('');

    var calc = computeVLSM();
    var outputHtml = '';
    if (calc.error) {
      outputHtml = '<div class="mistakes-box"><h4>' + escapeHtml(calc.error) + '</h4></div>';
    } else {
      var trs = calc.rows.map(function (r) {
        if (r.error) {
          return '<tr><td><strong>' + escapeHtml(r.name) + '</strong></td><td>' + r.needed + '</td><td colspan="5" style="color:var(--danger);font-weight:700;">' + escapeHtml(r.error) + '</td></tr>';
        }
        return (
          '<tr>' +
            '<td><strong>' + escapeHtml(r.name) + '</strong></td>' +
            '<td>' + r.needed + ' máy</td>' +
            '<td><code>' + r.netStr + '/' + r.prefix + '</code></td>' +
            '<td><code>' + r.maskStr + '</code></td>' +
            '<td><code>' + r.firstStr + ' – ' + r.lastStr + '</code></td>' +
            '<td><code>' + r.bcastStr + '</code></td>' +
            '<td><span class="badge badge-green">' + r.usable + ' IP</span></td>' +
          '</tr>'
        );
      }).join('');

      outputHtml = (
        '<div class="card" style="margin-top:16px;">' +
          '<h3 style="margin-top:0;">Bảng Quy hoạch VLSM (Tự động sắp xếp từ phòng lớn nhất xuống nhỏ nhất)</h3>' +
          '<p style="font-size:13.5px;color:var(--text-secondary);">Mạng gốc: <code>' + calc.base.netStr + '/' + calc.base.prefix + '</code> (Tổng khả dụng tối đa ' + calc.base.usableHosts.toLocaleString('vi-VN') + ' IP).</p>' +
          '<div class="data-table-wrap"><table class="data-table">' +
            '<thead><tr><th>Phòng ban / Liên kết</th><th>Cần</th><th>Network ID</th><th>Subnet Mask</th><th>Dải dùng được</th><th>Broadcast</th><th>Sức chứa</th></tr></thead>' +
            '<tbody>' + trs + '</tbody>' +
          '</table></div>' +
        '</div>'
      );
    }

    return (
      '<div class="card">' +
        '<h3 style="margin-top:0;">Công cụ Chia Mạng Con VLSM Tự Động cho Doanh Nghiệp</h3>' +
        '<p style="color:var(--text-secondary);margin-top:4px;">Nhập dải mạng tổng và số lượng máy tính từng phòng ban — App tự sắp xếp từ lớn xuống nhỏ và xuất ngay bảng IP để bạn gõ vào Cisco Packet Tracer.</p>' +
        '<div style="display:grid;grid-template-columns:1.3fr 1fr;gap:12px;margin:12px 0 16px;">' +
          '<div><label style="font-size:13px;font-weight:600;">Dải mạng gốc</label><input id="vlsm-base-input" class="form-input" value="' + escapeHtml(toolState.vlsmBase) + '"></div>' +
          '<div><label style="font-size:13px;font-weight:600;">CIDR gốc</label><select id="vlsm-prefix-select" class="form-select">' + prefixOpts + '</select></div>' +
        '</div>' +
        '<div style="margin-bottom:10px;font-size:13.5px;font-weight:700;">Danh sách phòng ban / đường kết nối:</div>' +
        deptRowsHtml +
        '<div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;">' +
          '<button id="vlsm-add-dept-btn" class="btn btn-secondary btn-sm">+ Thêm phòng ban</button>' +
          '<button id="vlsm-calc-btn" class="btn btn-primary btn-sm">Cập nhật bảng VLSM</button>' +
        '</div>' +
      '</div>' +
      outputHtml
    );
  }

  function renderPractice() {
    if (!toolState.quizProblem) generateQuizProblem();
    var prob = toolState.quizProblem;
    return (
      '<div class="card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
          '<h3 style="margin:0;">Bài Tập Luyện Phản Xạ Chia Mạng Con (+20 XP / bài đúng)</h3>' +
          '<button id="subnet-new-quiz-btn" class="btn btn-secondary btn-sm">Đổi đề mới</button>' +
        '</div>' +
        '<div class="analogy-box" style="margin:14px 0;">' +
          '<h4>Đề bài: Cho địa chỉ IP <code>' + prob.ipStr + '/' + prob.prefix + '</code> (Mask: <code>' + prob.solution.maskStr + '</code>)</h4>' +
          '<p style="margin:0;">Hãy tính toán bằng phương pháp "Bước Nhảy" và điền 4 thông số sau:</p>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div><label style="font-size:13px;font-weight:600;">1. Địa chỉ Mạng (Network ID)</label><input id="q-net" class="form-input" placeholder="vd: 192.168.1.64"></div>' +
          '<div><label style="font-size:13px;font-weight:600;">2. Địa chỉ Broadcast</label><input id="q-bcast" class="form-input" placeholder="vd: 192.168.1.127"></div>' +
          '<div><label style="font-size:13px;font-weight:600;">3. IP Host Đầu Tiên</label><input id="q-first" class="form-input" placeholder="vd: 192.168.1.65"></div>' +
          '<div><label style="font-size:13px;font-weight:600;">4. IP Host Cuối Cùng</label><input id="q-last" class="form-input" placeholder="vd: 192.168.1.126"></div>' +
        '</div>' +
        '<div style="margin-top:16px;display:flex;gap:10px;">' +
          '<button id="subnet-grade-btn" class="btn btn-primary">Chấm điểm ngay</button>' +
        '</div>' +
        toolState.quizResultHtml +
      '</div>'
    );
  }

  function render(container) {
    if (!container) return;
    var tabsHtml = (
      '<div class="tabs-bar">' +
        '<button class="tab-btn' + (toolState.tab === 'analyzer' ? ' active' : '') + '" data-subtab="analyzer">1. Máy tính Subnet trực quan</button>' +
        '<button class="tab-btn' + (toolState.tab === 'vlsm' ? ' active' : '') + '" data-subtab="vlsm">2. Quy hoạch VLSM đa phòng ban</button>' +
        '<button class="tab-btn' + (toolState.tab === 'practice' ? ' active' : '') + '" data-subtab="practice">3. Luyện tập chấm điểm (+20 XP)</button>' +
      '</div>'
    );

    var body = '';
    if (toolState.tab === 'analyzer') body = renderAnalyzer();
    else if (toolState.tab === 'vlsm') body = renderVLSM();
    else body = renderPractice();

    container.innerHTML = tabsHtml + body;
    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-subtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toolState.tab = btn.getAttribute('data-subtab');
        render(container);
      });
    });

    if (toolState.tab === 'analyzer') {
      var calcBtn = container.querySelector('#subnet-calc-btn');
      var ipInput = container.querySelector('#subnet-ip-input');
      var prefSel = container.querySelector('#subnet-prefix-select');
      if (calcBtn) {
        calcBtn.addEventListener('click', function () {
          toolState.ip = ipInput.value.trim();
          toolState.prefix = Number(prefSel.value);
          render(container);
        });
      }
      if (prefSel) {
        prefSel.addEventListener('change', function () {
          toolState.ip = ipInput.value.trim();
          toolState.prefix = Number(prefSel.value);
          render(container);
        });
      }
      container.querySelectorAll('.subnet-preset').forEach(function (btn) {
        btn.addEventListener('click', function () {
          toolState.ip = btn.getAttribute('data-ip');
          toolState.prefix = Number(btn.getAttribute('data-prefix'));
          render(container);
        });
      });
    } else if (toolState.tab === 'vlsm') {
      var baseIn = container.querySelector('#vlsm-base-input');
      var prefIn = container.querySelector('#vlsm-prefix-select');
      var syncInputs = function () {
        if (baseIn) toolState.vlsmBase = baseIn.value.trim();
        if (prefIn) toolState.vlsmPrefix = Number(prefIn.value);
        container.querySelectorAll('.vlsm-dept-name').forEach(function (el) {
          var i = Number(el.getAttribute('data-idx'));
          if (toolState.vlsmDepts[i]) toolState.vlsmDepts[i].name = el.value;
        });
        container.querySelectorAll('.vlsm-dept-hosts').forEach(function (el) {
          var i = Number(el.getAttribute('data-idx'));
          if (toolState.vlsmDepts[i]) toolState.vlsmDepts[i].hosts = Math.max(1, parseInt(el.value, 10) || 1);
        });
      };
      var addBtn = container.querySelector('#vlsm-add-dept-btn');
      if (addBtn) {
        addBtn.addEventListener('click', function () {
          syncInputs();
          toolState.vlsmDepts.push({ name: 'Phòng mới', hosts: 10 });
          render(container);
        });
      }
      var vlsmCalcBtn = container.querySelector('#vlsm-calc-btn');
      if (vlsmCalcBtn) {
        vlsmCalcBtn.addEventListener('click', function () {
          syncInputs();
          render(container);
        });
      }
      container.querySelectorAll('.vlsm-remove-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          syncInputs();
          var idx = Number(btn.getAttribute('data-idx'));
          if (toolState.vlsmDepts.length > 1) {
            toolState.vlsmDepts.splice(idx, 1);
            render(container);
          }
        });
      });
    } else if (toolState.tab === 'practice') {
      var newBtn = container.querySelector('#subnet-new-quiz-btn');
      if (newBtn) {
        newBtn.addEventListener('click', function () {
          generateQuizProblem();
          render(container);
        });
      }
      var gradeBtn = container.querySelector('#subnet-grade-btn');
      if (gradeBtn) {
        gradeBtn.addEventListener('click', function () {
          var sol = toolState.quizProblem.solution;
          var aNet = (container.querySelector('#q-net').value || '').trim();
          var aBcast = (container.querySelector('#q-bcast').value || '').trim();
          var aFirst = (container.querySelector('#q-first').value || '').trim();
          var aLast = (container.querySelector('#q-last').value || '').trim();

          var ok1 = aNet === sol.netStr;
          var ok2 = aBcast === sol.bcastStr;
          var ok3 = aFirst === sol.firstHostStr;
          var ok4 = aLast === sol.lastHostStr;
          var allOk = ok1 && ok2 && ok3 && ok4;

          if (allOk && window.NetEng.State) {
            window.NetEng.State.incrementSubnetSolved();
          }

          toolState.quizResultHtml = (
            '<div style="margin-top:16px;padding:16px;border-radius:10px;border:1px solid ' + (allOk ? 'var(--success)' : 'var(--warning)') + ';background:' + (allOk ? 'var(--success-soft)' : 'var(--warning-soft)') + ';">' +
              '<h4 style="margin:0 0 8px;">' + (allOk ? 'Xuất sắc! Bạn đã giải đúng cả 4/4 thông số (+20 XP)!' : 'Gần đúng rồi — hãy xem đối chiếu đáp án bên dưới:') + '</h4>' +
              '<ul style="margin:0 0 10px;padding-left:20px;">' +
                '<li>Network ID: <code>' + sol.netStr + '</code> — ' + (ok1 ? 'ĐÚNG' : 'Bạn nhập: ' + escapeHtml(aNet || '(trống)')) + '</li>' +
                '<li>Broadcast: <code>' + sol.bcastStr + '</code> — ' + (ok2 ? 'ĐÚNG' : 'Bạn nhập: ' + escapeHtml(aBcast || '(trống)')) + '</li>' +
                '<li>First Host: <code>' + sol.firstHostStr + '</code> — ' + (ok3 ? 'ĐÚNG' : 'Bạn nhập: ' + escapeHtml(aFirst || '(trống)')) + '</li>' +
                '<li>Last Host: <code>' + sol.lastHostStr + '</code> — ' + (ok4 ? 'ĐÚNG' : 'Bạn nhập: ' + escapeHtml(aLast || '(trống)')) + '</li>' +
              '</ul>' +
              '<strong>Giải thích chi tiết:</strong>' + buildMagicNumberExplanation(sol) +
            '</div>'
          );
          render(container);
        });
      }
    }
  }

  window.NetEng.SubnetTool = {
    render: render,
    calculateSubnet: calculateSubnet
  };
})();
