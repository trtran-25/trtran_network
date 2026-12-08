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

  function createInitialDevices() {
    return {
      SW1: {
        kind: 'switch',
        hostname: 'Switch',
        mode: 'user', // user | priv | config | config-if | config-vlan
        currentIf: null,
        currentVlan: null,
        enableSecret: '',
        domainLookup: true,
        vlans: {
          '1': { name: 'default', active: true }
        },
        interfaces: {
          'FastEthernet0/1': { short: 'Fa0/1', up: true, mode: 'access', accessVlan: '1', ip: '', mask: '' },
          'FastEthernet0/2': { short: 'Fa0/2', up: true, mode: 'access', accessVlan: '1', ip: '', mask: '' },
          'GigabitEthernet0/1': { short: 'G0/1', up: true, mode: 'access', accessVlan: '1', ip: '', mask: '' },
          'Vlan1': { short: 'Vlan1', up: false, mode: 'svi', ip: '', mask: '' }
        },
        routes: [],
        saved: false,
        log: [
          'Cisco IOS Software Simulator — Switch 2960-24TT (SW1)',
          'Gợi ý: Bắt đầu với lệnh "enable", rồi "configure terminal". Gõ "?" để xem trợ giúp.'
        ]
      },
      R1: {
        kind: 'router',
        hostname: 'Router',
        mode: 'user',
        currentIf: null,
        currentVlan: null,
        enableSecret: '',
        domainLookup: true,
        vlans: {},
        interfaces: {
          'GigabitEthernet0/0': { short: 'G0/0', up: false, ip: '', mask: '', encapVlan: null },
          'GigabitEthernet0/1': { short: 'G0/1', up: false, ip: '', mask: '', encapVlan: null }
        },
        routes: [],
        saved: false,
        log: [
          'Cisco IOS Software Simulator — Router 2911 (R1)',
          'Cổng G0/0 nối xuống SW1 (G0/1); G0/1 quay ra mô phỏng WAN.',
          'Gợi ý: Gõ "enable" -> "configure terminal" để bắt đầu cấu hình.'
        ]
      }
    };
  }

  var CHALLENGES = [
    {
      id: 'ios-c1',
      title: 'Thử thách 1: Đặt tên thiết bị & Tắt tra DNS',
      desc: 'Trên SW1, vào Global Config, đổi hostname thành "SW-UET" và tắt tra cứu DNS (no ip domain-lookup).',
      hint: 'enable -> conf t -> hostname SW-UET -> no ip domain-lookup',
      check: function (devs) {
        return devs.SW1.hostname === 'SW-UET' && devs.SW1.domainLookup === false;
      }
    },
    {
      id: 'ios-c2',
      title: 'Thử thách 2: Tạo VLAN 10 và gán cổng Fa0/1 vào VLAN 10',
      desc: 'Trên SW1, tạo VLAN 10 đặt tên "KETOAN", sau đó chuyển cổng Fa0/1 sang mode access và gán vào VLAN 10.',
      hint: 'vlan 10 -> name KETOAN -> exit -> int fa0/1 -> switchport mode access -> switchport access vlan 10',
      check: function (devs) {
        var v10 = devs.SW1.vlans['10'];
        var fa1 = devs.SW1.interfaces['FastEthernet0/1'];
        return Boolean(v10 && v10.name === 'KETOAN' && fa1.mode === 'access' && fa1.accessVlan === '10');
      }
    },
    {
      id: 'ios-c3',
      title: 'Thử thách 3: Bật Trunking nối lên Router trên cổng G0/1 của SW1',
      desc: 'Trên SW1, cấu hình cổng GigabitEthernet0/1 sang chế độ Trunk (switchport mode trunk).',
      hint: 'int g0/1 -> switchport mode trunk',
      check: function (devs) {
        return devs.SW1.interfaces['GigabitEthernet0/1'].mode === 'trunk';
      }
    },
    {
      id: 'ios-c4',
      title: 'Thử thách 4: Cấu hình Router-on-a-Stick trên R1 (g0/0.10)',
      desc: 'Chuyển sang tab thiết bị R1: bật cổng cha g0/0 (no shutdown), tạo cổng con g0/0.10, gắn encapsulation dot1Q 10 và đặt IP 192.168.10.1 255.255.255.0.',
      hint: 'enable -> conf t -> int g0/0 -> no shut -> int g0/0.10 -> encap dot1Q 10 -> ip add 192.168.10.1 255.255.255.0',
      check: function (devs) {
        var parent = devs.R1.interfaces['GigabitEthernet0/0'];
        var sub = devs.R1.interfaces['GigabitEthernet0/0.10'];
        return Boolean(parent && parent.up && sub && sub.encapVlan === '10' && sub.ip === '192.168.10.1' && sub.mask === '255.255.255.0');
      }
    },
    {
      id: 'ios-c5',
      title: 'Thử thách 5: Lưu cấu hình vào NVRAM trên R1',
      desc: 'Về chế độ Đặc quyền (#) trên R1 và lưu cấu hình bằng lệnh copy running-config startup-config (hoặc wr).',
      hint: 'end -> copy running-config startup-config (hoặc wr)',
      check: function (devs) {
        return devs.R1.saved === true;
      }
    }
  ];

  var sandbox = {
    activeDevice: 'SW1',
    devices: createInitialDevices(),
    history: [],
    historyIdx: -1
  };

  function getPrompt(dev) {
    if (dev.mode === 'user') return dev.hostname + '>';
    if (dev.mode === 'priv') return dev.hostname + '#';
    if (dev.mode === 'config') return dev.hostname + '(config)#';
    if (dev.mode === 'config-if') return dev.hostname + '(config-if)#';
    if (dev.mode === 'config-subif') return dev.hostname + '(config-subif)#';
    if (dev.mode === 'config-vlan') return dev.hostname + '(config-vlan)#';
    return dev.hostname + '>';
  }

  function resolveInterfaceName(dev, rawName) {
    var s = rawName.trim().toLowerCase().replace(/\s+/g, '');
    if (s.indexOf('fa0/1') === 0 || s === 'f0/1') return 'FastEthernet0/1';
    if (s.indexOf('fa0/2') === 0 || s === 'f0/2') return 'FastEthernet0/2';
    if (s === 'g0/0' || s === 'gi0/0' || s === 'gigabitethernet0/0') return 'GigabitEthernet0/0';
    if (s === 'g0/1' || s === 'gi0/1' || s === 'gigabitethernet0/1') return 'GigabitEthernet0/1';
    if (s.indexOf('g0/0.') === 0 || s.indexOf('gi0/0.') === 0 || s.indexOf('gigabitethernet0/0.') === 0) {
      var dotPart = s.split('.')[1];
      if (dotPart && /^\d+$/.test(dotPart)) return 'GigabitEthernet0/0.' + dotPart;
    }
    if (s === 'vlan1' || s === 'vl1') return 'Vlan1';
    if (dev.kind === 'switch' && /^vlan\d+$/.test(s)) {
      return 'Vlan' + s.replace('vlan', '');
    }
    return null;
  }

  function ipToNetworkPrefix(ip, mask) {
    if (!window.NetEng.SubnetTool) return ip;
    var calc = window.NetEng.SubnetTool.calculateSubnet(ip, maskToPrefix(mask));
    return calc ? calc.netStr + '/' + calc.prefix : ip;
  }

  function maskToPrefix(mask) {
    var parts = (mask || '').split('.').map(Number);
    if (parts.length !== 4) return 24;
    var count = 0;
    for (var i = 0; i < 4; i++) {
      var b = parts[i].toString(2);
      for (var j = 0; j < b.length; j++) if (b[j] === '1') count++;
    }
    return count;
  }

  function executeCommand(rawCmd) {
    var dev = sandbox.devices[sandbox.activeDevice];
    var promptBefore = getPrompt(dev);
    var trimmed = rawCmd.trim();

    if (!trimmed) {
      dev.log.push(promptBefore);
      return;
    }

    dev.log.push(promptBefore + ' ' + trimmed);
    var lower = trimmed.toLowerCase();
    var tokens = trimmed.split(/\s+/);
    var t0 = tokens[0].toLowerCase();

    if (lower === 'clear' || lower === 'cls') {
      dev.log = ['[Đã xóa màn hình terminal]'];
      return;
    }

    if (lower === '?') {
      if (dev.mode === 'user') {
        dev.log.push('  enable              Vào chế độ Đặc quyền (#)\n  ping <ip>           Kiểm tra kết nối\n  exit                Thoát phiên');
      } else if (dev.mode === 'priv') {
        dev.log.push('  configure terminal  Vào chế độ Cấu hình (conf t)\n  show ip int brief   Xem nhanh trạng thái các cổng\n  show vlan brief     Xem bảng VLAN (Switch)\n  show ip route       Xem bảng định tuyến\n  show running-config Xem cấu hình đang chạy\n  copy run start      Lưu cấu hình (hoặc wr)\n  ping <ip>           Kiểm tra kết nối');
      } else if (dev.mode === 'config') {
        dev.log.push('  hostname <name>     Đặt tên thiết bị\n  no ip domain-lookup Tắt tra DNS nhầm lệnh\n  vlan <id>           Tạo/sửa VLAN (Switch)\n  interface <name>    Vào cấu hình cổng (int g0/0, int fa0/1)\n  ip route <n> <m> <nh> Cấu hình Static Route (Router)\n  exit / end          Quay lại chế độ trước / #');
      } else if (dev.mode === 'config-if' || dev.mode === 'config-subif') {
        dev.log.push('  ip address <ip> <mask> Đặt địa chỉ IP\n  no shutdown            Bật cổng\n  shutdown               Tắt cổng\n  encapsulation dot1Q <id> Gắn VLAN cho subinterface\n  switchport mode access|trunk\n  switchport access vlan <id>\n  exit / end');
      } else if (dev.mode === 'config-vlan') {
        dev.log.push('  name <ten_vlan>     Đặt tên VLAN\n  exit / end');
      }
      return;
    }

    // Navigation commands across modes
    if (t0 === 'end' && dev.mode !== 'user') {
      dev.mode = 'priv';
      dev.currentIf = null;
      dev.currentVlan = null;
      return;
    }
    if (t0 === 'exit') {
      if (dev.mode === 'config-if' || dev.mode === 'config-subif' || dev.mode === 'config-vlan') {
        dev.mode = 'config';
        dev.currentIf = null;
        dev.currentVlan = null;
      } else if (dev.mode === 'config') {
        dev.mode = 'priv';
      } else if (dev.mode === 'priv') {
        dev.mode = 'user';
      }
      return;
    }

    if (dev.mode === 'user') {
      if (t0 === 'enable' || t0 === 'en') {
        dev.mode = 'priv';
        return;
      }
      if (t0 === 'ping' && tokens[1]) {
        handlePing(dev, tokens[1]);
        return;
      }
      dev.log.push('% Lệnh không hợp lệ hoặc cần vào chế độ "enable" trước.');
      return;
    }

    if (dev.mode === 'priv') {
      if ((t0 === 'configure' || t0 === 'conf') && tokens[1] && tokens[1].toLowerCase().indexOf('t') === 0) {
        dev.mode = 'config';
        dev.log.push('Enter configuration commands, one per line.  End with CNTL/Z.');
        return;
      }
      if (t0 === 'wr' || t0 === 'write' || (t0 === 'copy' && tokens.length >= 3 && tokens[1].indexOf('run') === 0 && tokens[2].indexOf('start') === 0)) {
        dev.saved = true;
        dev.log.push('Building configuration...\n[OK] Đã lưu cấu hình thành công vào NVRAM!');
        return;
      }
      if (t0 === 'show' || t0 === 'sh') {
        handleShow(dev, tokens.slice(1).join(' ').toLowerCase());
        return;
      }
      if (t0 === 'ping' && tokens[1]) {
        handlePing(dev, tokens[1]);
        return;
      }
      dev.log.push('% Invalid input detected at "^" marker. Gõ "?" để xem lệnh hợp lệ ở chế độ #.');
      return;
    }

    if (dev.mode === 'config') {
      if (t0 === 'hostname' && tokens[1]) {
        dev.hostname = tokens[1];
        return;
      }
      if (lower === 'no ip domain-lookup' || lower === 'no ip domain lookup') {
        dev.domainLookup = false;
        return;
      }
      if (t0 === 'enable' && tokens[1] === 'secret' && tokens[2]) {
        dev.enableSecret = tokens[2];
        return;
      }
      if (t0 === 'vlan' && tokens[1] && /^\d+$/.test(tokens[1])) {
        if (dev.kind !== 'switch') {
          dev.log.push('% Lệnh vlan chỉ hỗ trợ trên Switch.');
          return;
        }
        var vid = tokens[1];
        if (!dev.vlans[vid]) dev.vlans[vid] = { name: 'VLAN' + vid.padStart(4, '0'), active: true };
        dev.mode = 'config-vlan';
        dev.currentVlan = vid;
        return;
      }
      if ((t0 === 'interface' || t0 === 'int') && tokens[1]) {
        var ifName = resolveInterfaceName(dev, tokens.slice(1).join(''));
        if (!ifName) {
          dev.log.push('% Invalid interface type and number.');
          return;
        }
        if (!dev.interfaces[ifName]) {
          if (ifName.indexOf('.') !== -1) {
            dev.interfaces[ifName] = { short: 'G0/0.' + ifName.split('.')[1], up: true, ip: '', mask: '', encapVlan: null };
          } else {
            dev.interfaces[ifName] = { short: ifName, up: false, mode: 'svi', ip: '', mask: '' };
          }
        }
        dev.currentIf = ifName;
        dev.mode = ifName.indexOf('.') !== -1 ? 'config-subif' : 'config-if';
        return;
      }
      if (lower.indexOf('ip route ') === 0 && tokens.length >= 5) {
        if (dev.kind !== 'router') {
          dev.log.push('% Lệnh ip route trên Switch L2 chưa bật ip routing.');
          return;
        }
        dev.routes.push({ net: tokens[2], mask: tokens[3], nextHop: tokens[4], ad: tokens[5] || '1' });
        return;
      }
      dev.log.push('% Invalid input detected. Gõ "?" để xem lệnh hợp lệ ở (config)#.');
      return;
    }

    if (dev.mode === 'config-vlan') {
      if (t0 === 'name' && tokens[1]) {
        dev.vlans[dev.currentVlan].name = tokens[1];
        return;
      }
      if (t0 === 'vlan' && tokens[1] && /^\d+$/.test(tokens[1])) {
        var v2 = tokens[1];
        if (!dev.vlans[v2]) dev.vlans[v2] = { name: 'VLAN' + v2.padStart(4, '0'), active: true };
        dev.currentVlan = v2;
        return;
      }
      dev.log.push('% Invalid input in config-vlan mode.');
      return;
    }

    if (dev.mode === 'config-if' || dev.mode === 'config-subif') {
      var ifObj = dev.interfaces[dev.currentIf];
      if (lower === 'no shutdown' || lower === 'no shut') {
        ifObj.up = true;
        dev.log.push('%LINK-3-UPDOWN: Interface ' + dev.currentIf + ', changed state to up');
        return;
      }
      if (lower === 'shutdown' || lower === 'shut') {
        ifObj.up = false;
        dev.log.push('%LINK-5-CHANGED: Interface ' + dev.currentIf + ', changed state to administratively down');
        return;
      }
      if ((t0 === 'encapsulation' || t0 === 'encap') && tokens[1] && tokens[1].toLowerCase() === 'dot1q' && tokens[2]) {
        ifObj.encapVlan = tokens[2];
        return;
      }
      if (t0 === 'ip' && (tokens[1] === 'address' || tokens[1] === 'add') && tokens[2] && tokens[3]) {
        if (dev.currentIf.indexOf('.') !== -1 && !ifObj.encapVlan) {
          dev.log.push('% Configuring IP routing on a LAN subinterface is only allowed if that subinterface is already configured as part of an IEEE 802.1Q vLAN.');
          return;
        }
        ifObj.ip = tokens[2];
        ifObj.mask = tokens[3];
        return;
      }
      if ((t0 === 'switchport' || t0 === 'sw') && dev.kind === 'switch') {
        if (tokens[1] === 'mode' && (tokens[2] === 'access' || tokens[2] === 'trunk')) {
          ifObj.mode = tokens[2];
          return;
        }
        if (tokens[1] === 'access' && tokens[2] === 'vlan' && tokens[3]) {
          var targetV = tokens[3];
          if (!dev.vlans[targetV]) {
            dev.vlans[targetV] = { name: 'VLAN' + targetV.padStart(4, '0'), active: true };
            dev.log.push('% Access VLAN does not exist. Creating vlan ' + targetV);
          }
          ifObj.accessVlan = targetV;
          return;
        }
      }
      if ((t0 === 'interface' || t0 === 'int') && tokens[1]) {
        dev.mode = 'config';
        executeCommand(rawCmd);
        return;
      }
      dev.log.push('% Invalid input in interface configuration mode. Gõ "?" để xem lệnh.');
    }
  }

  function handleShow(dev, sub) {
    if (sub.indexOf('ip int') === 0) {
      var lines = ['Interface              IP-Address      OK? Method Status                Protocol'];
      Object.keys(dev.interfaces).forEach(function (k) {
        var o = dev.interfaces[k];
        var st = o.up ? 'up                    up' : 'administratively down down';
        var ipText = (o.ip || 'unassigned').padEnd(15, ' ');
        lines.push(k.padEnd(23, ' ') + ipText + ' YES manual ' + st);
      });
      dev.log.push(lines.join('\n'));
      return;
    }
    if (sub.indexOf('vlan') === 0 && dev.kind === 'switch') {
      var out = ['VLAN Name                             Status    Ports', '---- -------------------------------- --------- -------------------------------'];
      Object.keys(dev.vlans).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (vid) {
        var ports = [];
        Object.keys(dev.interfaces).forEach(function (k) {
          var o = dev.interfaces[k];
          if (o.mode === 'access' && o.accessVlan === vid) ports.push(o.short);
        });
        out.push(vid.padEnd(5, ' ') + dev.vlans[vid].name.padEnd(33, ' ') + 'active    ' + ports.join(', '));
      });
      dev.log.push(out.join('\n'));
      return;
    }
    if (sub.indexOf('ip route') === 0) {
      var rOut = ['Codes: C - connected, S - static, * - candidate default\n'];
      Object.keys(dev.interfaces).forEach(function (k) {
        var o = dev.interfaces[k];
        if (o.up && o.ip) {
          rOut.push('C    ' + ipToNetworkPrefix(o.ip, o.mask) + ' is directly connected, ' + k);
        }
      });
      dev.routes.forEach(function (rt) {
        rOut.push('S    ' + ipToNetworkPrefix(rt.net, rt.mask) + ' [' + rt.ad + '/0] via ' + rt.nextHop);
      });
      dev.log.push(rOut.join('\n'));
      return;
    }
    if (sub.indexOf('run') === 0) {
      var cfg = ['Current configuration:', '!', 'hostname ' + dev.hostname];
      if (!dev.domainLookup) cfg.push('no ip domain-lookup');
      if (dev.enableSecret) cfg.push('enable secret 5 $encrypted$');
      Object.keys(dev.interfaces).forEach(function (k) {
        var o = dev.interfaces[k];
        cfg.push('!\ninterface ' + k);
        if (o.encapVlan) cfg.push(' encapsulation dot1Q ' + o.encapVlan);
        if (o.ip) cfg.push(' ip address ' + o.ip + ' ' + o.mask);
        if (dev.kind === 'switch' && o.mode !== 'svi') {
          cfg.push(' switchport mode ' + o.mode);
          if (o.mode === 'access' && o.accessVlan !== '1') cfg.push(' switchport access vlan ' + o.accessVlan);
        }
        cfg.push(o.up ? ' no shutdown' : ' shutdown');
      });
      cfg.push('!\nend');
      dev.log.push(cfg.join('\n'));
      return;
    }
    dev.log.push('% Hỗ trợ: show ip interface brief | show vlan brief | show ip route | show running-config');
  }

  function handlePing(dev, targetIp) {
    if (targetIp === '127.0.0.1') {
      dev.log.push('Sending 5, 100-byte ICMP Echos to 127.0.0.1:\n!!!!!\nSuccess rate is 100 percent (5/5)');
      return;
    }
    var reachable = false;
    Object.keys(dev.interfaces).forEach(function (k) {
      var o = dev.interfaces[k];
      if (o.up && o.ip === targetIp) reachable = true;
    });
    if (reachable) {
      dev.log.push('Sending 5, 100-byte ICMP Echos to ' + targetIp + ':\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms');
    } else {
      dev.log.push('Sending 5, 100-byte ICMP Echos to ' + targetIp + ':\n.....\nSuccess rate is 0 percent (0/5)');
    }
  }

  function evaluateChallenges() {
    var newlyEarned = [];
    CHALLENGES.forEach(function (ch) {
      if (ch.check(sandbox.devices) && window.NetEng.State) {
        var added = window.NetEng.State.markIOSChallenge(ch.id);
        if (added) newlyEarned.push(ch.title);
      }
    });
    return newlyEarned;
  }

  function render(container) {
    if (!container) return;
    var dev = sandbox.devices[sandbox.activeDevice];
    var state = window.NetEng.State ? window.NetEng.State.get() : { iosChallenges: {} };
    var promptText = getPrompt(dev);

    var challengeCards = CHALLENGES.map(function (ch) {
      var passed = Boolean(ch.check(sandbox.devices) || (state.iosChallenges && state.iosChallenges[ch.id]));
      return (
        '<div class="card card-compact" style="margin-bottom:10px;border-left:4px solid ' + (passed ? 'var(--success)' : 'var(--accent)') + ';">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            '<strong style="font-size:13.5px;">' + escapeHtml(ch.title) + '</strong>' +
            '<span class="badge ' + (passed ? 'badge-green' : 'badge-neutral') + '">' + (passed ? 'Hoàn thành (+80 XP)' : 'Chưa xong') + '</span>' +
          '</div>' +
          '<p style="font-size:13px;color:var(--text-secondary);margin:6px 0;">' + escapeHtml(ch.desc) + '</p>' +
          '<details style="font-size:12.5px;"><summary style="cursor:pointer;color:var(--accent);font-weight:600;">Xem gợi ý lệnh</summary><code style="display:block;margin-top:6px;padding:6px 8px;">' + escapeHtml(ch.hint) + '</code></details>' +
        '</div>'
      );
    }).join('');

    container.innerHTML = (
      '<div class="card" style="margin-bottom:16px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
          '<div>' +
            '<h3 style="margin:0;">Mô phỏng Cisco IOS CLI ngay trên Trình duyệt</h3>' +
            '<p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">Thực hành gõ lệnh Cisco IOS mọi lúc mà chưa cần mở Packet Tracer. Hỗ trợ phím <code>?</code> gợi ý lệnh và mũi tên Lên/Xuống.</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button class="btn btn-sm ' + (sandbox.activeDevice === 'SW1' ? 'btn-primary' : 'btn-secondary') + '" data-dev="SW1">Switch SW1 (2960)</button>' +
            '<button class="btn btn-sm ' + (sandbox.activeDevice === 'R1' ? 'btn-primary' : 'btn-secondary') + '" data-dev="R1">Router R1 (2911)</button>' +
            '<button class="btn btn-sm btn-secondary" id="ios-reset-btn">Khởi động lại Lab</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ios-sandbox-grid">' +
        '<div class="ios-terminal">' +
          '<div class="cli-block-header">' +
            '<div class="cli-dots"><span class="cli-dot" style="background:#ef4444;"></span><span class="cli-dot" style="background:#f59e0b;"></span><span class="cli-dot" style="background:#22c55e;"></span><span style="margin-left:8px;color:#e2e8f0;font-weight:700;">' + escapeHtml(sandbox.activeDevice + ' — ' + dev.hostname) + ' Console</span></div>' +
            '<span style="font-size:12px;">Gõ ? để xem lệnh hỗ trợ</span>' +
          '</div>' +
          '<div id="ios-screen" class="ios-screen">' + escapeHtml(dev.log.join('\n')) + '</div>' +
          '<div class="ios-input-bar">' +
            '<span id="ios-prompt" class="ios-prompt-label">' + escapeHtml(promptText) + '</span>' +
            '<input id="ios-input" class="ios-cmd-input" autocomplete="off" spellcheck="false" placeholder="Nhập lệnh Cisco IOS rồi nhấn Enter...">' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h4 style="margin:0 0 10px;">5 Thử thách Luyện tay (Tự động chấm điểm)</h4>' +
          challengeCards +
        '</div>' +
      '</div>'
    );

    var screen = container.querySelector('#ios-screen');
    if (screen) screen.scrollTop = screen.scrollHeight;

    var input = container.querySelector('#ios-input');
    if (input) {
      input.focus();
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var val = input.value;
          if (val.trim()) {
            sandbox.history.unshift(val);
            sandbox.historyIdx = -1;
          }
          executeCommand(val);
          var earned = evaluateChallenges();
          render(container);
          if (earned.length > 0 && window.NetEng.App && window.NetEng.App.showToast) {
            window.NetEng.App.showToast('Hoàn thành: ' + earned[0] + ' (+80 XP)!');
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (sandbox.history.length > 0 && sandbox.historyIdx < sandbox.history.length - 1) {
            sandbox.historyIdx++;
            input.value = sandbox.history[sandbox.historyIdx];
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (sandbox.historyIdx > 0) {
            sandbox.historyIdx--;
            input.value = sandbox.history[sandbox.historyIdx];
          } else {
            sandbox.historyIdx = -1;
            input.value = '';
          }
        }
      });
    }

    container.querySelectorAll('[data-dev]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sandbox.activeDevice = btn.getAttribute('data-dev');
        render(container);
      });
    });

    var resetBtn = container.querySelector('#ios-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        sandbox.devices = createInitialDevices();
        render(container);
      });
    }
  }

  window.NetEng.IOSSandbox = {
    render: render
  };
})();
