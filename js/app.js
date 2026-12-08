(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  var Auth, CloudConfig, State, UETData, AcademicCatalog, Phases, AllLessons, AllLabs, Cheatsheet, Glossary;

  var viewState = {
    labDifficultyFilter: 'Tất cả',
    labStatusFilter: 'Tất cả',
    uetTab: 'overview',
    cheatCategory: 'Tất cả',
    cheatQuery: '',
    quizSelection: {},
    authTab: 'login', // login | register | profile | cloud
    authError: '',
    regColor: '#0284c7'
  };

  var ICONS = {
    home: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    graduation: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    book: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    network: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    library: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    calc: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01"/></svg>',
    terminal: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    glossary: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    rocket: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
    search: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    sun: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>',
    moon: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    save: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    ext: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    var toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2500);
  }

  function copyText(text, btn) {
    var done = function () {
      showToast('Đã copy vào Clipboard!');
      if (btn) {
        var old = btn.textContent;
        btn.textContent = 'Đã copy!';
        setTimeout(function () { btn.textContent = old; }, 1400);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    done();
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      var key = el.getAttribute('data-icon');
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
  }

  // ============================================================================
  // Cisco-Style Vector Topology SVG & Protocol Header Visualizers
  // ============================================================================
  function renderTopologySVG(diag, title) {
    if (!diag || !Array.isArray(diag.nodes)) return '';
    var w = diag.width || 720;
    var h = diag.height || 220;
    var nodeMap = {};
    diag.nodes.forEach(function (n) { nodeMap[n.id] = n; });

    var linksSvg = (diag.links || []).map(function (lnk) {
      var a = nodeMap[lnk.from];
      var b = nodeMap[lnk.to];
      if (!a || !b) return '';
      var isTrunk = lnk.style === 'trunk';
      var isDashed = lnk.style === 'dashed';
      var stroke = isTrunk ? '#0284c7' : (isDashed ? '#d97706' : '#64748b');
      var strokeW = isTrunk ? 3.5 : 2;
      var dash = isDashed ? 'stroke-dasharray="6,5"' : '';
      var mx = (a.x + b.x) / 2;
      var my = (a.y + b.y) / 2 - 7;
      var lblWidth = Math.max(66, String(lnk.label || '').length * 6.4 + 14);
      var lbl = lnk.label ? (
        '<rect x="' + (mx - lblWidth / 2) + '" y="' + (my - 11) + '" width="' + lblWidth + '" height="16" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" stroke-width="0.9" />' +
        '<text x="' + mx + '" y="' + (my + 1) + '" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--text-secondary)">' + escapeHtml(lnk.label) + '</text>'
      ) : '';
      return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + stroke + '" stroke-width="' + strokeW + '" ' + dash + ' />' + lbl;
    }).join('');

    var nodesSvg = diag.nodes.map(function (n) {
      var shape = '';
      if (n.type === 'router') {
        shape =
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="22" fill="#0369a1" stroke="#38bdf8" stroke-width="2.2" />' +
          '<path d="M' + (n.x - 10) + ' ' + n.y + 'h20M' + n.x + ' ' + (n.y - 10) + 'v20" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="3.5" fill="#38bdf8"/>';
      } else if (n.type === 'switch') {
        shape =
          '<rect x="' + (n.x - 24) + '" y="' + (n.y - 15) + '" width="48" height="30" rx="6" fill="#4338ca" stroke="#818cf8" stroke-width="2.2" />' +
          '<path d="M' + (n.x - 13) + ' ' + (n.y - 5) + 'h24m-4-3l4 3-4 3M' + (n.x + 13) + ' ' + (n.y + 5) + 'h-24m4-3l-4 3 4 3" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      } else if (n.type === 'server') {
        shape =
          '<rect x="' + (n.x - 17) + '" y="' + (n.y - 20) + '" width="34" height="40" rx="5" fill="#047857" stroke="#34d399" stroke-width="2" />' +
          '<line x1="' + (n.x - 10) + '" y1="' + (n.y - 10) + '" x2="' + (n.x + 10) + '" y2="' + (n.y - 10) + '" stroke="#a7f3d0" stroke-width="2"/>' +
          '<line x1="' + (n.x - 10) + '" y1="' + n.y + '" x2="' + (n.x + 10) + '" y2="' + n.y + '" stroke="#a7f3d0" stroke-width="2"/>' +
          '<circle cx="' + (n.x - 7) + '" cy="' + (n.y + 10) + '" r="2" fill="#34d399"/>';
      } else if (n.type === 'cloud') {
        shape =
          '<ellipse cx="' + n.x + '" cy="' + n.y + '" rx="32" ry="20" fill="#334155" stroke="#94a3b8" stroke-width="2" />' +
          '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">CLOUD</text>';
      } else if (n.type === 'firewall') {
        shape =
          '<rect x="' + (n.x - 20) + '" y="' + (n.y - 18) + '" width="40" height="36" rx="6" fill="#be123c" stroke="#fda4af" stroke-width="2" />' +
          '<path d="M' + n.x + ' ' + (n.y - 10) + 'l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10v-6z" fill="none" stroke="#fff" stroke-width="1.8"/>';
      } else if (n.type === 'ap') {
        shape =
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="20" fill="#6d28d9" stroke="#a78bfa" stroke-width="2" />' +
          '<path d="M' + (n.x - 9) + ' ' + (n.y - 3) + 'a12 12 0 0 1 18 0M' + (n.x - 5) + ' ' + (n.y + 2) + 'a7 7 0 0 1 10 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="' + n.x + '" cy="' + (n.y + 8) + '" r="2.2" fill="#fff"/>';
      } else {
        shape =
          '<rect x="' + (n.x - 19) + '" y="' + (n.y - 16) + '" width="38" height="26" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="2" />' +
          '<rect x="' + (n.x - 14) + '" y="' + (n.y - 11) + '" width="28" height="16" rx="2" fill="#38bdf8" fill-opacity="0.25" />' +
          '<path d="M' + (n.x - 8) + ' ' + (n.y + 15) + 'h16" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>';
      }

      return (
        '<g>' +
          shape +
          '<text x="' + n.x + '" y="' + (n.y + 34) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">' + escapeHtml(n.label) + '</text>' +
          (n.sub ? '<text x="' + n.x + '" y="' + (n.y + 47) + '" text-anchor="middle" font-size="10" fill="var(--text-muted)">' + escapeHtml(n.sub) + '</text>' : '') +
        '</g>'
      );
    }).join('');

    return (
      '<div class="topology-box">' +
        '<div class="topology-header"><span>' + escapeHtml(title || 'Sơ đồ Topology trực quan') + '</span><span class="badge badge-blue">Vector Topology</span></div>' +
        '<svg class="topology-svg" viewBox="0 0 ' + w + ' ' + (h + 24) + '" role="img" aria-label="Sơ đồ mạng">' +
          linksSvg + nodesSvg +
        '</svg>' +
        (diag.caption ? '<div class="topology-caption">' + escapeHtml(diag.caption) + '</div>' : '') +
      '</div>'
    );
  }

  function renderPacketHeader(ph) {
    if (!ph || !Array.isArray(ph.fields)) return '';
    var fieldsHtml = ph.fields.map(function (f) {
      var tone = f.tone ? 'tone-' + f.tone : 'tone-neutral';
      return (
        '<div class="packet-field ' + tone + '">' +
          '<div class="packet-field-top"><span>' + escapeHtml(f.name) + '</span><span class="packet-field-size">' + escapeHtml(f.size) + '</span></div>' +
          '<div class="packet-field-desc">' + escapeHtml(f.desc) + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="packet-header-card">' +
        '<div style="font-weight:700;font-size:15px;">' + escapeHtml(ph.title) + '</div>' +
        (ph.subtitle ? '<div style="font-size:13px;color:var(--text-muted);margin-top:3px;">' + escapeHtml(ph.subtitle) + '</div>' : '') +
        '<div class="packet-fields-strip">' + fieldsHtml + '</div>' +
      '</div>'
    );
  }

  function renderAcademicQuote(sq) {
    if (!sq) return '';
    return (
      '<div class="academic-quote">' +
        '<div class="academic-quote-header"><span>📚 Trích dẫn học thuật gốc: ' + escapeHtml(sq.citation) + '</span></div>' +
        '<p class="academic-quote-orig">' + escapeHtml(sq.original) + '</p>' +
        '<p class="academic-quote-vi"><strong>Diễn giải tiếng Việt:</strong> ' + escapeHtml(sq.translation) + '</p>' +
      '</div>'
    );
  }

  function renderCLIBlock(commands, label) {
    if (!commands || commands.length === 0) return '';
    var rawToCopy = commands.map(function (c) { return c.cmd; }).join('\n');
    var linesHtml = commands.map(function (c) {
      return (
        '<div class="cli-line-row">' +
          '<span class="cli-cmd">' + escapeHtml(c.cmd) + '</span>' +
          '<span class="cli-desc"># ' + escapeHtml(c.desc) + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="cli-block">' +
        '<div class="cli-block-header">' +
          '<div class="cli-dots"><span class="cli-dot" style="background:#ef4444;"></span><span class="cli-dot" style="background:#f59e0b;"></span><span class="cli-dot" style="background:#22c55e;"></span><span style="margin-left:8px;font-weight:600;color:#cbd5e1;">' + escapeHtml(label || 'Cisco IOS CLI') + '</span></div>' +
          '<button class="cli-copy-btn" data-copy="' + escapeHtml(rawToCopy) + '">Copy lệnh</button>' +
        '</div>' +
        '<div class="cli-lines">' + linesHtml + '</div>' +
      '</div>'
    );
  }

  // ============================================================================
  // Chrome & User Identity Chip Sync
  // ============================================================================
  function syncChrome(currentRoute) {
    var st = State.get();
    var user = Auth.getCurrentUser();
    var stats = State.getStats(AllLessons.length, AllLabs.length);

    document.getElementById('nav-lessons-badge').textContent = stats.lessonsDone + '/' + stats.totalLessons;
    document.getElementById('nav-labs-badge').textContent = stats.labsDone + '/' + stats.totalLabs;
    document.getElementById('sidebar-rank-title').textContent = stats.rankTitle;
    document.getElementById('sidebar-progress-fill').style.width = stats.overallPercent + '%';
    document.getElementById('sidebar-progress-text').textContent = stats.overallPercent + '% hoàn thành • ' + stats.xp + ' XP';

    document.getElementById('topbar-xp').textContent = '⚡ ' + stats.xp + ' XP';

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.innerHTML = (st.theme === 'dark' ? ICONS.sun + ' <span>Sáng</span>' : ICONS.moon + ' <span>Tối</span>');
    }
    var backupBtn = document.getElementById('backup-open-btn');
    if (backupBtn) {
      backupBtn.innerHTML = ICONS.save + ' <span class="hide-sm">JSON</span>';
    }

    // Update Topbar User Identity Chip
    var avatar = document.getElementById('user-avatar-circle');
    var nameEl = document.getElementById('user-chip-name');
    var dotEl = document.getElementById('user-sync-dot');
    var lblEl = document.getElementById('user-sync-label');
    if (avatar && nameEl && dotEl && lblEl) {
      avatar.style.background = user.avatarColor || '#64748b';
      avatar.textContent = Auth.getInitials(user.displayName || 'K');
      nameEl.textContent = Auth.isGuest() ? 'Khách (Đăng nhập)' : user.displayName;
      dotEl.className = 'sync-dot';
      if (user.mode === 'supabase') {
        dotEl.classList.add(user.syncStatus || 'synced');
        lblEl.textContent = user.syncStatus === 'syncing' ? 'Đang đồng bộ Cloud...' : (user.syncStatus === 'error' ? 'Lỗi đồng bộ Cloud' : '☁️ Đã đồng bộ Cloud');
      } else if (user.mode === 'local') {
        dotEl.classList.add('local');
        lblEl.textContent = user.cohort || 'Đã lưu trên máy';
      } else {
        lblEl.textContent = 'Chưa tạo tài khoản';
      }
    }

    document.querySelectorAll('.sidebar-nav .nav-item').forEach(function (el) {
      var r = el.getAttribute('data-route');
      var active = false;
      if (r === currentRoute) active = true;
      else if (r === 'lessons' && currentRoute === 'lesson') active = true;
      else if (r === 'labs' && currentRoute === 'lab') active = true;
      el.classList.toggle('active', active);
    });
  }

  // ============================================================================
  // User Auth & Cloud Sync Modal
  // ============================================================================
  function openAuthModal(defaultTab) {
    if (defaultTab) viewState.authTab = defaultTab;
    else viewState.authTab = Auth.isGuest() ? 'login' : 'profile';
    viewState.authError = '';
    document.getElementById('auth-modal').classList.add('open');
    renderAuthModalBody();
  }

  function renderAuthModalBody() {
    var container = document.getElementById('auth-modal-body');
    if (!container) return;

    var user = Auth.getCurrentUser();
    var isGuest = Auth.isGuest();
    var isCloud = Auth.isCloudConfigured();
    var cfg = CloudConfig.get();
    var localAccounts = Auth.listLocalAccounts();

    var tabButtons = (
      '<div class="auth-tabs">' +
        '<button class="tab-btn' + (viewState.authTab === 'login' ? ' active' : '') + '" data-authtab="login">Đăng nhập</button>' +
        '<button class="tab-btn' + (viewState.authTab === 'register' ? ' active' : '') + '" data-authtab="register">Tạo tài khoản</button>' +
        '<button class="tab-btn' + (viewState.authTab === 'profile' ? ' active' : '') + '" data-authtab="profile">Hồ sơ &amp; Mã đồng bộ</button>' +
        '<button class="tab-btn' + (viewState.authTab === 'cloud' ? ' active' : '') + '" data-authtab="cloud">Cloud Web (Supabase)</button>' +
      '</div>'
    );

    var errHtml = viewState.authError ? '<div class="auth-error-msg">' + escapeHtml(viewState.authError) + '</div>' : '';
    var body = '';

    if (viewState.authTab === 'login') {
      var savedListHtml = '';
      if (localAccounts.length > 0) {
        savedListHtml = (
          '<div style="margin-bottom:14px;">' +
            '<div style="font-size:12.5px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Tài khoản đã lưu trên trình duyệt này (bấm để chọn nhanh):</div>' +
            '<div class="account-switcher-list">' +
              localAccounts.map(function (acc) {
                return (
                  '<div class="account-row" data-pick-id="' + escapeHtml(acc.identifier) + '">' +
                    '<span class="user-avatar-circle" style="background:' + escapeHtml(acc.avatarColor) + ';">' + escapeHtml(Auth.getInitials(acc.displayName)) + '</span>' +
                    '<div style="flex:1;"><div style="font-weight:700;font-size:13.5px;">' + escapeHtml(acc.displayName) + '</div><div style="font-size:12px;color:var(--text-muted);">' + escapeHtml(acc.identifier) + ' • ' + escapeHtml(acc.cohort) + '</div></div>' +
                    '<span class="badge badge-blue">Chọn</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        );
      }

      body = (
        '<div style="font-size:13.2px;color:var(--text-secondary);margin-bottom:12px;">' +
          (isCloud ? '☁️ Đang bật chế độ <strong>Cloud Supabase</strong>: nhập Email và Mật khẩu để đồng bộ xuyên thiết bị.' : '💾 Đang ở chế độ <strong>Tài khoản trên trình duyệt</strong> (lưu tách biệt theo từng user bằng SHA-256 + Salt). Muốn đồng bộ qua Internet khi deploy web, cấu hình ở tab <em>Cloud Web</em>.') +
        '</div>' +
        savedListHtml +
        '<form id="auth-login-form">' +
          '<div class="form-group"><label class="form-label">Email hoặc Mã SV / Tên đăng nhập</label><input id="login-id" class="form-input" required placeholder="vd: 25022035@vnu.edu.vn hoặc trunguet"></div>' +
          '<div class="form-group"><label class="form-label">Mật khẩu</label><input id="login-pass" class="form-input" type="password" required placeholder="Nhập mật khẩu..."></div>' +
          '<label style="display:flex;align-items:center;gap:8px;font-size:13px;margin-bottom:14px;cursor:pointer;"><input id="login-merge-guest" type="checkbox"> Gộp thêm tiến trình đang học ở chế độ Khách vào tài khoản này</label>' +
          '<button type="submit" class="btn btn-primary" style="width:100%;">Đăng nhập &amp; Tải tiến trình</button>' +
        '</form>'
      );
    } else if (viewState.authTab === 'register') {
      var swatches = Auth.AVATAR_COLORS.map(function (col) {
        return '<span class="color-swatch' + (viewState.regColor === col ? ' active' : '') + '" style="background:' + col + ';" data-rcolor="' + col + '"></span>';
      }).join('');

      body = (
        '<form id="auth-register-form">' +
          '<div class="form-group"><label class="form-label">Tên hiển thị</label><input id="reg-name" class="form-input" required placeholder="vd: Trần Thành Trung"></div>' +
          '<div class="form-group"><label class="form-label">' + (isCloud ? 'Email (bắt buộc để đồng bộ Supabase Cloud)' : 'Email hoặc Mã SV UET / Username') + '</label><input id="reg-id" class="form-input" required placeholder="vd: 25022035@vnu.edu.vn"></div>' +
          '<div class="form-group"><label class="form-label">Khóa / Ngành học</label><input id="reg-cohort" class="form-input" value="QH-2025 • CN8 (Khoa học máy tính)"></div>' +
          '<div class="form-group"><label class="form-label">Màu Avatar</label><div class="color-swatch-row">' + swatches + '</div></div>' +
          '<div class="form-group"><label class="form-label">Mật khẩu (' + (isCloud ? 'tối thiểu 6 ký tự' : 'tối thiểu 4 ký tự') + ')</label><input id="reg-pass" class="form-input" type="password" required></div>' +
          '<label style="display:flex;align-items:center;gap:8px;font-size:13px;margin-bottom:14px;cursor:pointer;"><input id="reg-merge-guest" type="checkbox" checked> Chuyển toàn bộ bài học &amp; Lab bạn vừa làm ở chế độ Khách sang tài khoản mới này</label>' +
          '<button type="submit" class="btn btn-primary" style="width:100%;">Tạo tài khoản &amp; Bắt đầu lưu tiến trình</button>' +
        '</form>'
      );
    } else if (viewState.authTab === 'profile') {
      var syncCode = Auth.exportSyncCode();
      body = (
        '<div class="card card-compact" style="margin-bottom:14px;display:flex;align-items:center;gap:12px;">' +
          '<span class="user-avatar-circle" style="width:42px;height:42px;font-size:15px;background:' + escapeHtml(user.avatarColor) + ';">' + escapeHtml(Auth.getInitials(user.displayName)) + '</span>' +
          '<div style="flex:1;">' +
            '<div style="font-weight:700;font-size:15.5px;">' + escapeHtml(user.displayName) + '</div>' +
            '<div style="font-size:12.5px;color:var(--text-muted);">ID: <code>' + escapeHtml(user.userId) + '</code> • Chế độ: <strong>' + escapeHtml(user.mode.toUpperCase()) + '</strong></div>' +
          '</div>' +
          (!isGuest ? '<button id="auth-logout-btn" class="btn btn-danger-outline btn-sm">Đăng xuất</button>' : '') +
        '</div>' +
        (!isGuest ? (
          '<form id="auth-profile-form" style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid var(--border-color);">' +
            '<div class="grid-2">' +
              '<div class="form-group"><label class="form-label">Sửa tên hiển thị</label><input id="prof-name" class="form-input" value="' + escapeHtml(user.displayName) + '"></div>' +
              '<div class="form-group"><label class="form-label">Khóa / Định hướng</label><input id="prof-cohort" class="form-input" value="' + escapeHtml(user.cohort) + '"></div>' +
            '</div>' +
            '<button type="submit" class="btn btn-secondary btn-sm">Lưu thông tin hồ sơ</button>' +
          '</form>'
        ) : '') +
        '<div>' +
          '<h4 style="margin:0 0 6px;">Mã Đồng Bộ Nhanh Giữa Các Thiết Bị (Không cần Server)</h4>' +
          '<p style="font-size:13px;color:var(--text-secondary);margin:0 0 8px;">Copy chuỗi mã dưới đây sang máy tính / điện thoại khác (hoặc dán từ máy cũ vào) để chuyển nguyên vẹn tài khoản + toàn bộ tiến độ chỉ trong 2 giây:</p>' +
          '<div style="display:flex;gap:8px;margin-bottom:10px;">' +
            '<input id="sync-code-out" class="form-input" readonly value="' + escapeHtml(syncCode) + '">' +
            '<button id="copy-sync-code-btn" class="btn btn-primary btn-sm" style="white-space:nowrap;">Copy mã</button>' +
          '</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<input id="sync-code-in" class="form-input" placeholder="Dán mã UETNE2:... vào đây để khôi phục sang máy này">' +
            '<button id="import-sync-code-btn" class="btn btn-secondary btn-sm" style="white-space:nowrap;">Nạp mã</button>' +
          '</div>' +
        '</div>'
      );
    } else {
      body = (
        '<div style="font-size:13.5px;color:var(--text-secondary);margin-bottom:12px;">' +
          'Để mỗi người dùng có thể <strong>Đăng ký / Đăng nhập và tự động đồng bộ tiến trình lên Database đám mây</strong> sau khi bạn deploy web lên GitHub Pages / Vercel, hãy tạo 1 project miễn phí tại <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">supabase.com</a> và dán 2 khóa công khai (<code>URL</code> + <code>anon key</code>) vào đây (hoặc điền thẳng vào file <code>js/cloud-config.js</code> trước khi push GitHub).' +
        '</div>' +
        '<form id="cloud-cfg-form">' +
          '<div class="form-group"><label class="form-label">Supabase Project URL</label><input id="cfg-sb-url" class="form-input" value="' + escapeHtml(cfg.supabaseUrl) + '" placeholder="https://xxxxxxxxxxxx.supabase.co"></div>' +
          '<div class="form-group"><label class="form-label">Supabase Anon Public Key</label><input id="cfg-sb-key" class="form-input" value="' + escapeHtml(cfg.supabaseAnonKey) + '" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
            '<button type="submit" class="btn btn-primary btn-sm">Lưu cấu hình Cloud</button>' +
            (user.mode === 'supabase' ? '<button type="button" id="cloud-sync-now-btn" class="btn btn-secondary btn-sm">☁️ Đồng bộ ngay</button>' : '') +
            '<button type="button" id="cloud-clear-btn" class="btn btn-secondary btn-sm">Xóa cấu hình Cloud</button>' +
          '</div>' +
        '</form>' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong style="font-size:13px;">SQL tạo bảng + Row-Level Security (chạy 1 lần trong Supabase SQL Editor):</strong><button id="copy-sql-btn" class="btn btn-secondary btn-sm">Copy SQL</button></div>' +
          '<pre style="background:#0b1120;color:#e2e8f0;padding:12px;border-radius:9px;font-size:11.8px;overflow-x:auto;margin:0;"><code>' + escapeHtml(CloudConfig.SUPABASE_SETUP_SQL) + '</code></pre>' +
        '</div>'
      );
    }

    container.innerHTML = tabButtons + errHtml + body;

    // Bind events
    container.querySelectorAll('[data-authtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.authTab = btn.getAttribute('data-authtab');
        viewState.authError = '';
        renderAuthModalBody();
      });
    });

    container.querySelectorAll('[data-pick-id]').forEach(function (row) {
      row.addEventListener('click', function () {
        var idInput = container.querySelector('#login-id');
        var passInput = container.querySelector('#login-pass');
        if (idInput) idInput.value = row.getAttribute('data-pick-id');
        if (passInput) passInput.focus();
      });
    });

    container.querySelectorAll('[data-rcolor]').forEach(function (sw) {
      sw.addEventListener('click', function () {
        viewState.regColor = sw.getAttribute('data-rcolor');
        renderAuthModalBody();
      });
    });

    var loginForm = container.querySelector('#auth-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        viewState.authError = '';
        try {
          await Auth.login({
            identifier: container.querySelector('#login-id').value,
            password: container.querySelector('#login-pass').value,
            mergeGuestProgress: container.querySelector('#login-merge-guest').checked
          });
          document.getElementById('auth-modal').classList.remove('open');
          showToast('Đăng nhập thành công! Chào ' + Auth.getCurrentUser().displayName);
          route();
        } catch (err) {
          viewState.authError = err.message || 'Đăng nhập thất bại.';
          renderAuthModalBody();
        }
      });
    }

    var regForm = container.querySelector('#auth-register-form');
    if (regForm) {
      regForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        viewState.authError = '';
        try {
          await Auth.register({
            displayName: container.querySelector('#reg-name').value,
            identifier: container.querySelector('#reg-id').value,
            cohort: container.querySelector('#reg-cohort').value,
            avatarColor: viewState.regColor,
            password: container.querySelector('#reg-pass').value,
            mergeGuestProgress: container.querySelector('#reg-merge-guest').checked
          });
          document.getElementById('auth-modal').classList.remove('open');
          showToast('Tạo tài khoản thành công! Tiến trình của bạn đã được lưu riêng.');
          route();
        } catch (err) {
          viewState.authError = err.message || 'Đăng ký thất bại.';
          renderAuthModalBody();
        }
      });
    }

    var profForm = container.querySelector('#auth-profile-form');
    if (profForm) {
      profForm.addEventListener('submit', function (e) {
        e.preventDefault();
        Auth.updateProfile({
          displayName: container.querySelector('#prof-name').value,
          cohort: container.querySelector('#prof-cohort').value
        });
        showToast('Đã cập nhật thông tin hồ sơ!');
        renderAuthModalBody();
        syncChrome(getCurrentRouteKey());
      });
    }

    var logoutBtn = container.querySelector('#auth-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        Auth.logout();
        document.getElementById('auth-modal').classList.remove('open');
        showToast('Đã đăng xuất về chế độ Khách (dữ liệu tài khoản vẫn được giữ nguyên).');
        route();
      });
    }

    var copySyncBtn = container.querySelector('#copy-sync-code-btn');
    if (copySyncBtn) {
      copySyncBtn.addEventListener('click', function () {
        copyText(container.querySelector('#sync-code-out').value, copySyncBtn);
      });
    }

    var impSyncBtn = container.querySelector('#import-sync-code-btn');
    if (impSyncBtn) {
      impSyncBtn.addEventListener('click', function () {
        viewState.authError = '';
        try {
          var code = container.querySelector('#sync-code-in').value;
          Auth.importSyncCode(code);
          document.getElementById('auth-modal').classList.remove('open');
          showToast('Đã khôi phục tài khoản & tiến độ từ mã đồng bộ!');
          route();
        } catch (err) {
          viewState.authError = err.message || 'Mã đồng bộ không hợp lệ.';
          renderAuthModalBody();
        }
      });
    }

    var cloudForm = container.querySelector('#cloud-cfg-form');
    if (cloudForm) {
      cloudForm.addEventListener('submit', function (e) {
        e.preventDefault();
        CloudConfig.saveOverride(
          container.querySelector('#cfg-sb-url').value,
          container.querySelector('#cfg-sb-key').value
        );
        showToast(CloudConfig.isConfigured() ? 'Đã kích hoạt kết nối Cloud Supabase!' : 'Đã lưu (URL/Key chưa đầy đủ).');
        renderAuthModalBody();
      });
    }

    var cloudClearBtn = container.querySelector('#cloud-clear-btn');
    if (cloudClearBtn) {
      cloudClearBtn.addEventListener('click', function () {
        CloudConfig.saveOverride('', '');
        showToast('Đã xóa cấu hình Supabase tùy chỉnh.');
        renderAuthModalBody();
      });
    }

    var cloudSyncNowBtn = container.querySelector('#cloud-sync-now-btn');
    if (cloudSyncNowBtn) {
      cloudSyncNowBtn.addEventListener('click', async function () {
        var ok = await Auth.syncNow();
        showToast(ok ? '☁️ Đã đồng bộ lên Cloud thành công!' : 'Đồng bộ Cloud thất bại — kiểm tra mạng hoặc bảng SQL.');
        renderAuthModalBody();
      });
    }

    var copySqlBtn = container.querySelector('#copy-sql-btn');
    if (copySqlBtn) {
      copySqlBtn.addEventListener('click', function () {
        copyText(CloudConfig.SUPABASE_SETUP_SQL, copySqlBtn);
      });
    }
  }

  // ============================================================================
  // View 1: Dashboard
  // ============================================================================
  function renderDashboard(main) {
    var st = State.get();
    var user = Auth.getCurrentUser();
    var isGuest = Auth.isGuest();
    var stats = State.getStats(AllLessons.length, AllLabs.length);

    var nextLesson = AllLessons.find(function (l) { return !State.isLessonComplete(l.id); }) || AllLessons[0];
    var nextLab = AllLabs.find(function (l) { return !State.isLabComplete(l.id); }) || AllLabs[0];

    var resumeHref = st.lastActiveItem
      ? (st.lastActiveItem.type === 'lab' ? '#/lab/' + st.lastActiveItem.id : '#/lesson/' + st.lastActiveItem.id)
      : '#/lesson/' + nextLesson.id;
    var resumeLabel = st.lastActiveItem ? ('Học tiếp: ' + st.lastActiveItem.title) : ('Bắt đầu ngay: ' + nextLesson.title);

    var radius = 44;
    var circ = 2 * Math.PI * radius;
    var offset = circ - (stats.overallPercent / 100) * circ;

    var guestPromptHtml = isGuest ? (
      '<div class="card card-compact" style="margin-bottom:20px;border-left:4px solid var(--accent);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
        '<div>' +
          '<strong style="font-size:15px;">👤 Bạn đang học ở chế độ Khách — Hãy tạo tài khoản để lưu riêng tiến trình!</strong>' +
          '<div style="font-size:13.5px;color:var(--text-secondary);margin-top:2px;">Tạo tài khoản trong 5 giây (tự động giữ nguyên tiến trình hiện tại) để tách biệt từng học viên và sẵn sàng đồng bộ lên Web Cloud Supabase.</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button id="dash-open-register" class="btn btn-primary btn-sm">Tạo tài khoản / Đăng nhập</button>' +
        '</div>' +
      '</div>'
    ) : '';

    var phaseCardsHtml = Phases.map(function (ph) {
      var total = ph.lessons.length;
      var done = ph.lessons.filter(function (l) { return State.isLessonComplete(l.id); }).length;
      var pct = total > 0 ? Math.round((done / total) * 100) : 0;
      var firstPending = ph.lessons.find(function (l) { return !State.isLessonComplete(l.id); }) || ph.lessons[0];

      return (
        '<div class="card phase-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">' +
            '<span class="badge badge-blue">' + escapeHtml(ph.uetTag) + '</span>' +
            '<span class="badge ' + (pct === 100 ? 'badge-green' : 'badge-neutral') + '">' + done + '/' + total + ' bài</span>' +
          '</div>' +
          '<h3 style="margin:6px 0;">' + escapeHtml(ph.title) + '</h3>' +
          '<p style="font-size:13.8px;color:var(--text-secondary);margin:0 0 14px;">' + escapeHtml(ph.description) + '</p>' +
          '<div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill ' + (pct === 100 ? 'green' : '') + '" style="width:' + pct + '%;"></div></div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="font-size:12.8px;color:var(--text-muted);font-weight:600;">' + pct + '% hoàn thành</span>' +
            '<a href="#/lesson/' + firstPending.id + '" class="btn btn-secondary btn-sm">' + (done === 0 ? 'Bắt đầu học →' : 'Học tiếp →') + '</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<section class="hero-banner">' +
        '<div>' +
          '<span class="badge" style="background:rgba(56,189,248,0.22);color:#bae6fd;">' + (isGuest ? 'UET-VNU Khóa QH-2025 • Ngành CN8 (7480101)' : 'Xin chào, ' + escapeHtml(user.displayName) + ' (' + escapeHtml(user.cohort) + ')') + '</span>' +
          '<h1>Lộ trình Network Engineer Chuẩn Giáo Trình Đại Học Mở &amp; RFC</h1>' +
          '<p>Học liệu trích dẫn trực tiếp từ Peterson &amp; Davie, ĐH UMass Kurose-Ross, Loyola Chicago, UCLouvain &amp; IETF RFC — diễn giải dễ hiểu cho người mới, gắn liền 13 bài Lab Cisco Packet Tracer và lộ trình 135 TC ngành CN8 UET.</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<a href="' + escapeHtml(resumeHref) + '" class="btn btn-primary">▶ ' + escapeHtml(resumeLabel) + '</a>' +
            '<a href="#/lab/lab-00" class="btn btn-secondary" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);">Mở Lab 0 Packet Tracer</a>' +
            '<a href="#/sources" class="btn btn-secondary" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);">Thư viện Học liệu Mở</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero-ring-card">' +
          '<div class="ring-wrap">' +
            '<svg width="108" height="108" viewBox="0 0 108 108">' +
              '<circle cx="54" cy="54" r="' + radius + '" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="9" />' +
              '<circle cx="54" cy="54" r="' + radius + '" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + offset + '" transform="rotate(-90 54 54)" />' +
            '</svg>' +
            '<div class="ring-center-text">' + stats.overallPercent + '%<span class="ring-center-sub">Tổng tiến độ</span></div>' +
          '</div>' +
          '<div style="font-size:12px;color:#e2e8f0;margin-top:8px;text-align:center;">' + escapeHtml(stats.rankTitle) + '</div>' +
        '</div>' +
      '</section>' +

      guestPromptHtml +

      '<div class="stats-grid">' +
        '<div class="stat-card"><div class="stat-label">Lý thuyết đã học</div><div class="stat-value">' + stats.lessonsDone + ' / ' + stats.totalLessons + '</div><div class="stat-sub">Trích dẫn nguồn Đại học + RFC</div></div>' +
        '<div class="stat-card"><div class="stat-label">Lab Packet Tracer</div><div class="stat-value">' + stats.labsDone + ' / ' + stats.totalLabs + '</div><div class="stat-sub">Hướng dẫn từng cú click &amp; CLI</div></div>' +
        '<div class="stat-card"><div class="stat-label">Quiz đạt (&ge;60%)</div><div class="stat-value">' + stats.quizzesPassed + ' / ' + stats.totalLessons + '</div><div class="stat-sub">IOS CLI: ' + stats.iosDone + '/5 | Subnet: ' + stats.subnetCount + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Điểm XP &amp; Chuỗi học</div><div class="stat-value">' + stats.xp + ' XP</div><div class="stat-sub">Chuỗi: ' + stats.streak + ' ngày liên tiếp</div></div>' +
      '</div>' +

      '<div class="grid-2" style="margin-bottom:24px;">' +
        '<div class="card card-compact">' +
          '<span class="badge badge-blue">Đề xuất Lý thuyết tiếp theo</span>' +
          '<h3 style="margin:8px 0 4px;">Bài ' + nextLesson.order + ': ' + escapeHtml(nextLesson.title) + '</h3>' +
          '<p style="font-size:13.5px;color:var(--text-secondary);margin:0 0 12px;">' + escapeHtml(nextLesson.subtitle) + '</p>' +
          '<a href="#/lesson/' + nextLesson.id + '" class="btn btn-primary btn-sm">Mở bài học (' + nextLesson.estimatedMinutes + ' phút) →</a>' +
        '</div>' +
        '<div class="card card-compact">' +
          '<span class="badge badge-indigo">Thực hành tiếp theo (Packet Tracer)</span>' +
          '<h3 style="margin:8px 0 4px;">' + escapeHtml(nextLab.title) + '</h3>' +
          '<p style="font-size:13.5px;color:var(--text-secondary);margin:0 0 12px;">' + escapeHtml(nextLab.subtitle) + '</p>' +
          '<a href="#/lab/' + nextLab.id + '" class="btn btn-primary btn-sm">Mở hướng dẫn Lab →</a>' +
        '</div>' +
      '</div>' +

      '<div class="section-header"><h2 class="section-title">4 Giai đoạn Chinh phục Kiến thức &amp; Thực chiến</h2><a href="#/lessons" class="btn btn-secondary btn-sm">Xem danh sách 16 bài</a></div>' +
      '<div class="grid-2">' + phaseCardsHtml + '</div>'
    );

    var openRegBtn = main.querySelector('#dash-open-register');
    if (openRegBtn) {
      openRegBtn.addEventListener('click', function () { openAuthModal('register'); });
    }
  }

  // ============================================================================
  // View 2: Lessons Catalog & Editorial 2-Column Lesson Reader
  // ============================================================================
  function renderLessonsCatalog(main) {
    var html = '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">16 Bài Lý Thuyết Chuẩn Giáo Trình Đại Học Mở &amp; RFC</h1></div>';
    Phases.forEach(function (ph) {
      var done = ph.lessons.filter(function (l) { return State.isLessonComplete(l.id); }).length;
      html += (
        '<div class="card" style="margin-bottom:20px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
            '<div><span class="badge badge-blue">' + escapeHtml(ph.uetTag) + '</span><h2 style="margin:6px 0 4px;font-size:18.5px;">' + escapeHtml(ph.title) + '</h2></div>' +
            '<span class="badge ' + (done === ph.lessons.length ? 'badge-green' : 'badge-neutral') + '">' + done + '/' + ph.lessons.length + ' hoàn thành</span>' +
          '</div>' +
          '<p style="color:var(--text-secondary);font-size:13.8px;margin:0 0 14px;">' + escapeHtml(ph.description) + '</p>' +
          '<div style="display:flex;flex-direction:column;gap:10px;">' +
            ph.lessons.map(function (l) {
              var isDone = State.isLessonComplete(l.id);
              var q = State.get().quizScores[l.id];
              var qBadge = q ? (' • Quiz: ' + q.bestScore + '/' + q.total) : '';
              return (
                '<div class="lesson-list-item ' + (isDone ? 'completed' : '') + '" data-nav="#/lesson/' + l.id + '">' +
                  '<div class="lesson-num">' + (isDone ? '✓' : l.order) + '</div>' +
                  '<div style="flex:1;min-width:0;">' +
                    '<div style="font-weight:700;font-size:15px;">Bài ' + l.order + ': ' + escapeHtml(l.title) + '</div>' +
                    '<div style="font-size:13.2px;color:var(--text-secondary);">' + escapeHtml(l.subtitle) + '</div>' +
                    '<div style="font-size:12px;color:var(--text-muted);margin-top:4px;">⏱ ~' + l.estimatedMinutes + ' phút • ' + (l.academicSources ? l.academicSources.length : 0) + ' nguồn gốc ĐH/RFC • ' + l.quiz.length + ' câu Quiz' + qBadge + '</div>' +
                  '</div>' +
                  '<span class="badge ' + (isDone ? 'badge-green' : 'badge-blue') + '">' + (isDone ? 'Đã xong' : 'Học ngay →') + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      );
    });
    main.innerHTML = html;
    main.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () { location.hash = el.getAttribute('data-nav'); });
    });
  }

  function renderLessonDetail(main, lessonId) {
    var idx = AllLessons.findIndex(function (l) { return l.id === lessonId; });
    if (idx === -1) {
      main.innerHTML = '<div class="card"><h2>Không tìm thấy bài học</h2><a href="#/lessons" class="btn btn-primary">Quay lại danh sách</a></div>';
      return;
    }
    var lesson = AllLessons[idx];
    var phase = Phases.find(function (p) { return p.id === lesson.phaseId; });
    var prevLesson = idx > 0 ? AllLessons[idx - 1] : null;
    var nextLesson = idx < AllLessons.length - 1 ? AllLessons[idx + 1] : null;
    var isDone = State.isLessonComplete(lesson.id);

    if (!State.get().lastActiveItem || State.get().lastActiveItem.id !== lesson.id) {
      State.setLastActive('lesson', lesson.id, 'Bài ' + lesson.order + ': ' + lesson.title);
    }

    var objectivesHtml = (lesson.objectives && lesson.objectives.length > 0) ? (
      '<div class="objectives-box">' +
        '<h4>🎯 Mục tiêu sau khi học xong bài này</h4>' +
        '<ul>' + lesson.objectives.map(function (o) { return '<li>' + escapeHtml(o) + '</li>'; }).join('') + '</ul>' +
      '</div>'
    ) : '';

    var sectionsHtml = lesson.sections.map(function (sec, sIdx) {
      var sid = sec.id || ('sec-' + (sIdx + 1));
      return (
        '<section id="' + sid + '" class="lesson-section prose-content">' +
          '<h3>' + escapeHtml(sec.heading) + '</h3>' +
          renderAcademicQuote(sec.sourceQuote) +
          sec.html +
          (sec.keyTakeaway ? '<div class="key-takeaway"><strong>💡 Ghi nhớ cốt lõi:</strong> ' + escapeHtml(sec.keyTakeaway) + '</div>' : '') +
        '</section>'
      );
    }).join('');

    var linkedLabsHtml = (lesson.linkedLabIds || []).map(function (lid) {
      var lab = AllLabs.find(function (x) { return x.id === lid; });
      if (!lab) return '';
      var lDone = State.isLabComplete(lab.id);
      return (
        '<a href="#/lab/' + lab.id + '" class="lab-card ' + (lDone ? 'completed' : '') + '" style="text-decoration:none;color:inherit;">' +
          '<div class="lesson-num">' + (lDone ? '✓' : ('L' + lab.order)) + '</div>' +
          '<div style="flex:1;"><div style="font-weight:700;">' + escapeHtml(lab.title) + '</div><div style="font-size:13px;color:var(--text-secondary);">' + escapeHtml(lab.subtitle) + '</div></div>' +
          '<span class="btn btn-primary btn-sm">Mở Lab →</span>' +
        '</a>'
      );
    }).join('');

    var quizState = viewState.quizSelection[lesson.id] || { answers: {}, submitted: false };
    var savedQuiz = State.get().quizScores[lesson.id];

    var quizHtml = lesson.quiz.map(function (q, qIdx) {
      var chosen = quizState.answers[qIdx];
      var optsHtml = q.options.map(function (opt, oIdx) {
        var cls = 'quiz-option';
        if (quizState.submitted) {
          if (oIdx === q.correctIndex) cls += ' correct';
          else if (chosen === oIdx && oIdx !== q.correctIndex) cls += ' wrong';
        }
        return (
          '<label class="' + cls + '">' +
            '<input type="radio" name="q_' + lesson.id + '_' + qIdx + '" value="' + oIdx + '"' + (chosen === oIdx ? ' checked' : '') + ' data-qidx="' + qIdx + '" data-oidx="' + oIdx + '">' +
            '<span>' + escapeHtml(opt) + '</span>' +
          '</label>'
        );
      }).join('');

      var explHtml = quizState.submitted
        ? '<div class="quiz-explanation"><strong>' + (chosen === q.correctIndex ? '✅ Chính xác!' : '❌ Chưa đúng.') + '</strong> ' + escapeHtml(q.explanation) + '</div>'
        : '';

      return '<div class="quiz-question"><div style="font-weight:700;margin-bottom:8px;">Câu ' + (qIdx + 1) + ': ' + escapeHtml(q.question) + '</div>' + optsHtml + explHtml + '</div>';
    }).join('');

    var tocLinks = lesson.sections.map(function (sec, sIdx) {
      var sid = sec.id || ('sec-' + (sIdx + 1));
      return '<li><a href="javascript:void(0)" class="toc-link" data-scrollto="' + sid + '">' + escapeHtml(sec.heading) + '</a></li>';
    }).join('') + '<li><a href="javascript:void(0)" class="toc-link" data-scrollto="lesson-quiz-sec">📝 Kiểm tra nhanh Quiz</a></li>';

    var sourcesLinks = (lesson.academicSources || []).map(function (src) {
      return '<a href="' + escapeHtml(src.url) + '" target="_blank" rel="noopener noreferrer" class="source-pill-link"><span>' + escapeHtml(src.label) + '</span>' + ICONS.ext + '</a>';
    }).join('');

    main.innerHTML = (
      '<div class="breadcrumb"><a href="#/dashboard">Dashboard</a> › <a href="#/lessons">16 Bài học</a> › <span>' + escapeHtml(phase ? phase.title : '') + '</span></div>' +
      '<div class="reader-layout">' +
        '<div class="reader-main">' +
          '<div class="card" style="margin-bottom:16px;">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
              '<span class="badge badge-blue">Bài ' + lesson.order + ' / ' + AllLessons.length + '</span>' +
              '<span class="badge badge-indigo">⏱ ~' + lesson.estimatedMinutes + ' phút</span>' +
              '<span class="badge ' + (isDone ? 'badge-green' : 'badge-neutral') + '">' + (isDone ? '✓ Đã hoàn thành (+100 XP)' : 'Đang học') + '</span>' +
            '</div>' +
            '<h1 style="margin:0 0 6px;font-size:23.5px;line-height:1.3;">' + escapeHtml(lesson.title) + '</h1>' +
            '<p style="margin:0 0 10px;color:var(--text-secondary);">' + escapeHtml(lesson.subtitle) + '</p>' +
            '<div style="font-size:13px;color:var(--accent);font-weight:600;">🎓 Liên kết UET CN8: ' + escapeHtml(lesson.uetLink) + '</div>' +
          '</div>' +

          objectivesHtml +

          '<div class="analogy-box">' +
            '<h4>💡 ' + escapeHtml(lesson.analogy.title) + '</h4>' +
            '<p style="margin:0;">' + lesson.analogy.text + '</p>' +
          '</div>' +

          renderTopologySVG(lesson.diagram, 'Sơ đồ minh họa Bài ' + lesson.order) +
          renderPacketHeader(lesson.packetHeader) +

          sectionsHtml +

          (lesson.cliPreview && lesson.cliPreview.length > 0
            ? '<h3 style="margin:20px 0 8px;">💻 Câu lệnh thực hành liên quan</h3>' + renderCLIBlock(lesson.cliPreview, 'Lệnh minh họa Bài ' + lesson.order)
            : '') +

          '<div class="mistakes-box">' +
            '<h4>⚠️ Lỗi sinh viên hay mắc phải</h4>' +
            '<ul style="margin:0;padding-left:20px;">' + lesson.commonMistakes.map(function (m) { return '<li>' + escapeHtml(m) + '</li>'; }).join('') + '</ul>' +
          '</div>' +

          (linkedLabsHtml ? '<div class="section-header"><h3 class="section-title">🖧 Thực hành ngay trên Cisco Packet Tracer</h3></div><div style="display:flex;flex-direction:column;gap:10px;">' + linkedLabsHtml + '</div>' : '') +

          '<div id="lesson-quiz-sec" class="quiz-box">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
              '<h3 style="margin:0;">📝 Kiểm tra nhanh kiến thức Bài ' + lesson.order + '</h3>' +
              (savedQuiz ? '<span class="badge badge-green">Điểm cao nhất: ' + savedQuiz.bestScore + '/' + savedQuiz.total + '</span>' : '') +
            '</div>' +
            quizHtml +
            '<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">' +
              '<button id="submit-quiz-btn" class="btn btn-primary">Chấm điểm Quiz</button>' +
              (quizState.submitted ? '<button id="retry-quiz-btn" class="btn btn-secondary">Làm lại Quiz</button>' : '') +
            '</div>' +
          '</div>' +

          '<div class="card card-compact" style="margin-bottom:20px;">' +
            '<h4 style="margin:0 0 8px;">📒 Ghi chú cá nhân (Tự động lưu theo User)</h4>' +
            '<textarea id="lesson-note-input" class="notes-textarea" placeholder="Ghi lại ý chính hoặc thắc mắc để hỏi giảng viên UET...">' + escapeHtml(State.getNote(lesson.id)) + '</textarea>' +
          '</div>' +

          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
            (prevLesson ? '<a href="#/lesson/' + prevLesson.id + '" class="btn btn-secondary">← Bài ' + prevLesson.order + '</a>' : '<span></span>') +
            (nextLesson ? '<a href="#/lesson/' + nextLesson.id + '" class="btn btn-primary">Bài tiếp: ' + nextLesson.order + '. ' + escapeHtml(nextLesson.title) + ' →</a>' : '<a href="#/labs" class="btn btn-success">Chuyển sang thực hành Labs →</a>') +
          '</div>' +
        '</div>' +

        '<aside class="reader-toc-rail">' +
          '<div class="toc-card">' +
            '<button id="toggle-lesson-done-btn" class="btn ' + (isDone ? 'btn-success' : 'btn-primary') + '" style="width:100%;margin-bottom:12px;">' +
              (isDone ? '✓ Đã hoàn thành bài' : '○ Đánh dấu hoàn thành (+100 XP)') +
            '</button>' +
            '<div class="toc-title">Mục lục bài học</div>' +
            '<ul class="toc-list">' + tocLinks + '</ul>' +
          '</div>' +
          (sourcesLinks ? '<div class="toc-card"><div class="toc-title">Nguồn Đại học &amp; Chuẩn RFC gốc</div>' + sourcesLinks + '</div>' : '') +
        '</aside>' +
      '</div>'
    );

    bindCopyButtons(main);

    main.querySelectorAll('[data-scrollto]').forEach(function (lnk) {
      lnk.addEventListener('click', function () {
        var target = document.getElementById(lnk.getAttribute('data-scrollto'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    var doneBtn = main.querySelector('#toggle-lesson-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var nowDone = State.toggleLessonComplete(lesson.id);
        showToast(nowDone ? 'Đã hoàn thành bài học (+100 XP)!' : 'Đã bỏ đánh dấu.');
        renderLessonDetail(main, lesson.id);
        syncChrome('lesson');
      });
    }

    main.querySelectorAll('.quiz-option input[type="radio"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!viewState.quizSelection[lesson.id]) {
          viewState.quizSelection[lesson.id] = { answers: {}, submitted: false };
        }
        viewState.quizSelection[lesson.id].answers[Number(radio.getAttribute('data-qidx'))] = Number(radio.getAttribute('data-oidx'));
      });
    });

    var subBtn = main.querySelector('#submit-quiz-btn');
    if (subBtn) {
      subBtn.addEventListener('click', function () {
        var cur = viewState.quizSelection[lesson.id] || { answers: {}, submitted: false };
        var score = 0;
        lesson.quiz.forEach(function (q, i) { if (cur.answers[i] === q.correctIndex) score++; });
        cur.submitted = true;
        viewState.quizSelection[lesson.id] = cur;
        State.saveQuizScore(lesson.id, score, lesson.quiz.length);
        showToast('Kết quả Quiz: ' + score + '/' + lesson.quiz.length + ' câu đúng!');
        renderLessonDetail(main, lesson.id);
        syncChrome('lesson');
      });
    }

    var retryBtn = main.querySelector('#retry-quiz-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        viewState.quizSelection[lesson.id] = { answers: {}, submitted: false };
        renderLessonDetail(main, lesson.id);
      });
    }

    var noteEl = main.querySelector('#lesson-note-input');
    if (noteEl) {
      noteEl.addEventListener('input', function () { State.saveNote(lesson.id, noteEl.value); });
    }
  }

  // ============================================================================
  // View 3: Packet Tracer Labs Catalog & Runner
  // ============================================================================
  function renderLabsCatalog(main) {
    var diffs = ['Tất cả', 'Cơ bản', 'Trung bình', 'Nâng cao', 'Capstone'];
    var statsFilter = ['Tất cả', 'Chưa làm', 'Đã hoàn thành'];

    var filtered = AllLabs.filter(function (lab) {
      var okDiff = viewState.labDifficultyFilter === 'Tất cả' || lab.difficulty === viewState.labDifficultyFilter;
      var done = State.isLabComplete(lab.id);
      var okStat = viewState.labStatusFilter === 'Tất cả' ||
                   (viewState.labStatusFilter === 'Đã hoàn thành' && done) ||
                   (viewState.labStatusFilter === 'Chưa làm' && !done);
      return okDiff && okStat;
    });

    var cardsHtml = filtered.map(function (lab) {
      var done = State.isLabComplete(lab.id);
      var checked = Object.keys(State.getLabCheckedSteps(lab.id)).length;
      var totalSteps = lab.steps.length;
      var diffCls = lab.difficulty === 'Cơ bản' ? 'badge-green' : (lab.difficulty === 'Trung bình' ? 'badge-blue' : (lab.difficulty === 'Capstone' ? 'badge-purple' : 'badge-amber'));
      return (
        '<div class="lab-card ' + (done ? 'completed' : '') + '" data-nav="#/lab/' + lab.id + '">' +
          '<div class="lesson-num">' + (done ? '✓' : ('L' + lab.order)) + '</div>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:4px;">' +
              '<span class="badge ' + diffCls + '">' + escapeHtml(lab.difficulty) + '</span>' +
              '<span class="badge badge-neutral">⏱ ~' + lab.estimatedMinutes + ' phút</span>' +
              '<span class="badge ' + (done ? 'badge-green' : 'badge-neutral') + '">' + checked + '/' + totalSteps + ' bước</span>' +
            '</div>' +
            '<div style="font-weight:700;font-size:15.5px;">' + escapeHtml(lab.title) + '</div>' +
            '<div style="font-size:13.2px;color:var(--text-secondary);">' + escapeHtml(lab.subtitle) + '</div>' +
          '</div>' +
          '<span class="btn btn-primary btn-sm">' + (done ? 'Xem lại →' : 'Thực hành →') + '</span>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">13 Bài Thực Hành Cisco Packet Tracer (Lab 0 → Lab 12 Capstone)</h1></div>' +
      '<div class="card card-compact" style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
          '<span style="font-size:13px;font-weight:700;">Độ khó:</span>' +
          diffs.map(function (d) { return '<button class="btn btn-sm ' + (viewState.labDifficultyFilter === d ? 'btn-primary' : 'btn-secondary') + '" data-diff="' + d + '">' + d + '</button>'; }).join('') +
        '</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
          '<span style="font-size:13px;font-weight:700;">Trạng thái:</span>' +
          statsFilter.map(function (s) { return '<button class="btn btn-sm ' + (viewState.labStatusFilter === s ? 'btn-primary' : 'btn-secondary') + '" data-lstat="' + s + '">' + s + '</button>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:12px;">' + (cardsHtml || '<div class="card">Không có bài Lab nào khớp bộ lọc.</div>') + '</div>'
    );

    main.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () { location.hash = el.getAttribute('data-nav'); });
    });
    main.querySelectorAll('[data-diff]').forEach(function (btn) {
      btn.addEventListener('click', function () { viewState.labDifficultyFilter = btn.getAttribute('data-diff'); renderLabsCatalog(main); });
    });
    main.querySelectorAll('[data-lstat]').forEach(function (btn) {
      btn.addEventListener('click', function () { viewState.labStatusFilter = btn.getAttribute('data-lstat'); renderLabsCatalog(main); });
    });
  }

  function renderLabDetail(main, labId) {
    var idx = AllLabs.findIndex(function (l) { return l.id === labId; });
    if (idx === -1) {
      main.innerHTML = '<div class="card"><h2>Không tìm thấy bài Lab</h2><a href="#/labs" class="btn btn-primary">Quay lại</a></div>';
      return;
    }
    var lab = AllLabs[idx];
    var prevLab = idx > 0 ? AllLabs[idx - 1] : null;
    var nextLab = idx < AllLabs.length - 1 ? AllLabs[idx + 1] : null;
    var isDone = State.isLabComplete(lab.id);
    var checkedSteps = State.getLabCheckedSteps(lab.id);
    var checkedCount = Object.keys(checkedSteps).length;
    var pct = lab.steps.length > 0 ? Math.round((checkedCount / lab.steps.length) * 100) : 0;

    if (!State.get().lastActiveItem || State.get().lastActiveItem.id !== lab.id) {
      State.setLastActive('lab', lab.id, lab.title);
    }

    var devicesRows = lab.devices.map(function (d) { return '<tr><td><strong>' + escapeHtml(d.model) + '</strong></td><td>' + d.qty + '</td><td>' + escapeHtml(d.note) + '</td></tr>'; }).join('');
    var cablingRows = lab.cabling.map(function (c) { return '<tr><td><code>' + escapeHtml(c.from) + '</code></td><td><code>' + escapeHtml(c.to) + '</code></td><td>' + escapeHtml(c.cableType) + '</td></tr>'; }).join('');
    var ipRows = lab.ipTable.map(function (row) { return '<tr><td><strong>' + escapeHtml(row.device) + '</strong></td><td><code>' + escapeHtml(row.iface) + '</code></td><td><code>' + escapeHtml(row.ip) + '</code></td><td><code>' + escapeHtml(row.mask) + '</code></td><td><code>' + escapeHtml(row.gateway) + '</code></td></tr>'; }).join('');

    var stepsHtml = lab.steps.map(function (step) {
      var stepChecked = Boolean(checkedSteps[step.id]);
      return (
        '<div id="' + step.id + '" class="lab-step-card ' + (stepChecked ? 'step-done' : '') + '">' +
          '<div class="step-header-row">' +
            '<input type="checkbox" class="step-checkbox" data-stepid="' + step.id + '"' + (stepChecked ? ' checked' : '') + '>' +
            '<div style="flex:1;min-width:0;">' +
              '<h4 style="margin:0 0 6px;font-size:16px;">' + escapeHtml(step.title) + '</h4>' +
              '<p style="margin:0 0 10px;color:var(--text-secondary);">' + escapeHtml(step.instructions) + '</p>' +
              renderCLIBlock(step.commands, 'Lệnh Packet Tracer') +
              (step.tip ? '<div class="beginner-bridge" style="margin-bottom:0;"><strong>💡 Mẹo hay:</strong> ' + escapeHtml(step.tip) + '</div>' : '') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var tocHtml =
      '<li><a href="javascript:void(0)" class="toc-link" data-scrollto="lab-iptable">📋 Bảng Quy hoạch IP</a></li>' +
      lab.steps.map(function (s) {
        return '<li><a href="javascript:void(0)" class="toc-link" data-scrollto="' + s.id + '">' + escapeHtml(s.title) + '</a></li>';
      }).join('') +
      '<li><a href="javascript:void(0)" class="toc-link" data-scrollto="lab-verify">✅ Nghiệm thu &amp; Sửa lỗi</a></li>';

    main.innerHTML = (
      '<div class="breadcrumb"><a href="#/dashboard">Dashboard</a> › <a href="#/labs">13 Lab Packet Tracer</a> › <span>Lab ' + lab.order + '</span></div>' +
      '<div class="reader-layout">' +
        '<div class="reader-main">' +
          '<div class="card" style="margin-bottom:16px;">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
              '<span class="badge badge-indigo">' + escapeHtml(lab.difficulty) + '</span>' +
              '<span class="badge badge-neutral">⏱ ~' + lab.estimatedMinutes + ' phút</span>' +
              '<span class="badge ' + (isDone ? 'badge-green' : 'badge-blue') + '">' + checkedCount + '/' + lab.steps.length + ' bước (' + pct + '%)</span>' +
            '</div>' +
            '<h1 style="margin:0 0 6px;font-size:23px;">' + escapeHtml(lab.title) + '</h1>' +
            '<p style="margin:0;color:var(--text-secondary);">' + escapeHtml(lab.subtitle) + '</p>' +
            '<div class="progress-track" style="margin-top:14px;"><div class="progress-fill green" style="width:' + pct + '%;"></div></div>' +
          '</div>' +

          renderTopologySVG(lab.topology, 'Sơ đồ đấu nối trong Packet Tracer (Lab ' + lab.order + ')') +

          '<div class="grid-2" style="margin-bottom:16px;">' +
            '<div class="card card-compact"><h3 style="margin-top:0;">🎯 Mục tiêu</h3><ul style="margin:0;padding-left:20px;color:var(--text-secondary);">' + lab.objectives.map(function (o) { return '<li>' + escapeHtml(o) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="card card-compact"><h3 style="margin-top:0;">📦 Thiết bị cần lấy</h3><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Model</th><th>SL</th><th>Ghi chú</th></tr></thead><tbody>' + devicesRows + '</tbody></table></div></div>' +
          '</div>' +

          '<div class="card card-compact" style="margin-bottom:16px;"><h3 style="margin-top:0;">🔌 Bảng Đi Dây (Cabling)</h3><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Đầu A</th><th>Đầu B</th><th>Loại cáp</th></tr></thead><tbody>' + cablingRows + '</tbody></table></div></div>' +
          '<div id="lab-iptable" class="card card-compact" style="margin-bottom:18px;scroll-margin-top:84px;"><h3 style="margin-top:0;">📋 Bảng Quy Hoạch Địa Chỉ IP</h3><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Thiết bị</th><th>Cổng</th><th>IP</th><th>Mask</th><th>Gateway</th></tr></thead><tbody>' + ipRows + '</tbody></table></div></div>' +

          '<div class="section-header"><h2 class="section-title">🛠️ Các bước thực hành chi tiết</h2></div>' +
          stepsHtml +

          '<div id="lab-verify" class="grid-2" style="margin:18px 0;scroll-margin-top:84px;">' +
            '<div class="key-takeaway" style="margin:0;"><h4 style="margin:0 0 8px;">✅ Tiêu chí nghiệm thu</h4><ul style="margin:0;padding-left:20px;">' + lab.verification.map(function (v) { return '<li>' + escapeHtml(v) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="mistakes-box" style="margin:0;"><h4>🔧 Gặp lỗi? Cách sửa nhanh</h4>' + lab.troubleshooting.map(function (t) { return '<div style="margin-bottom:8px;"><strong>Triệu chứng:</strong> ' + escapeHtml(t.symptom) + '<br><strong>Nguyên nhân:</strong> ' + escapeHtml(t.cause) + '<br><strong>Cách sửa:</strong> ' + escapeHtml(t.fix) + '</div>'; }).join('') + '</div>' +
          '</div>' +

          '<div class="card card-compact" style="margin-bottom:20px;"><h4 style="margin:0 0 8px;">📒 Nhật ký thực hành Lab (Tự động lưu theo User)</h4><textarea id="lab-note-input" class="notes-textarea" placeholder="Ghi lại lỗi đã gặp hoặc kết quả kiểm tra khi chạy file .pkt...">' + escapeHtml(State.getNote(lab.id)) + '</textarea></div>' +

          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
            (prevLab ? '<a href="#/lab/' + prevLab.id + '" class="btn btn-secondary">← Lab ' + prevLab.order + '</a>' : '<span></span>') +
            (nextLab ? '<a href="#/lab/' + nextLab.id + '" class="btn btn-primary">Lab tiếp: ' + escapeHtml(nextLab.title) + ' →</a>' : '<a href="#/tools/ios-cli" class="btn btn-success">Thử sức Cisco IOS Simulator →</a>') +
          '</div>' +
        '</div>' +

        '<aside class="reader-toc-rail">' +
          '<div class="toc-card">' +
            '<button id="toggle-lab-done-btn" class="btn ' + (isDone ? 'btn-success' : 'btn-primary') + '" style="width:100%;margin-bottom:12px;">' +
              (isDone ? '✓ Đã hoàn thành Lab' : '○ Hoàn thành Lab (+150 XP)') +
            '</button>' +
            '<div class="toc-title">Tiến độ các bước</div>' +
            '<ul class="toc-list">' + tocHtml + '</ul>' +
          '</div>' +
        '</aside>' +
      '</div>'
    );

    bindCopyButtons(main);

    main.querySelectorAll('[data-scrollto]').forEach(function (lnk) {
      lnk.addEventListener('click', function () {
        var target = document.getElementById(lnk.getAttribute('data-scrollto'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    main.querySelectorAll('.step-checkbox').forEach(function (cb) {
      cb.addEventListener('change', function () {
        State.toggleLabStep(lab.id, cb.getAttribute('data-stepid'), lab.steps.length);
        renderLabDetail(main, lab.id);
        syncChrome('lab');
      });
    });

    var doneBtn = main.querySelector('#toggle-lab-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var nowDone = State.toggleLabComplete(lab.id);
        showToast(nowDone ? 'Đã hoàn thành Lab (+150 XP)!' : 'Đã bỏ đánh dấu.');
        renderLabDetail(main, lab.id);
        syncChrome('lab');
      });
    }

    var noteEl = main.querySelector('#lab-note-input');
    if (noteEl) {
      noteEl.addEventListener('input', function () { State.saveNote(lab.id, noteEl.value); });
    }
  }

  // ============================================================================
  // View 4: Open University Textbooks & RFC Catalog (#/sources)
  // ============================================================================
  function renderSourcesPage(main) {
    var cat = AcademicCatalog || { intro: '', sources: [] };
    var cards = cat.sources.map(function (s) {
      return (
        '<div class="card card-compact">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">' +
            '<span class="badge badge-indigo">' + escapeHtml(s.license) + '</span>' +
            '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Mở tài liệu gốc ' + ICONS.ext + '</a>' +
          '</div>' +
          '<h3 style="margin:10px 0 4px;font-size:17px;">' + escapeHtml(s.title) + '</h3>' +
          '<div style="font-size:13px;color:var(--text-muted);font-weight:600;margin-bottom:8px;">Tác giả / Tổ chức: ' + escapeHtml(s.author) + '</div>' +
          '<p style="font-size:13.8px;color:var(--text-secondary);margin:0 0 10px;">' + escapeHtml(s.uetNote) + '</p>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            s.usedIn.map(function (u) { return '<span class="badge badge-blue">' + escapeHtml(u) + '</span>'; }).join('') +
          '</div>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">📚 Thư viện Học liệu Mở Đại học &amp; Chuẩn RFC Miễn phí</h1></div>' +
      '<div class="beginner-bridge" style="margin-top:0;margin-bottom:20px;">' + escapeHtml(cat.intro) + '</div>' +
      '<div class="grid-2">' + cards + '</div>'
    );
  }

  // ============================================================================
  // View 5: UET-VNU CN8 (QH-2025) 135-Credit Roadmap & Elective Advisor
  // ============================================================================
  function renderUETPage(main) {
    var st = State.get();
    var meta = UETData.meta;
    var plan = st.uetElectivePlan || { foundation: [], core: [], supplementary: [], trackPreset: 'core-infra' };

    var tabsHtml = (
      '<div class="section-header" style="margin-top:0;">' +
        '<div>' +
          '<span class="badge badge-blue">' + escapeHtml(meta.university + ' • ' + meta.cohort) + '</span>' +
          '<h1 style="margin:6px 0 4px;font-size:23.5px;">🎓 Lộ Trình Ngành ' + escapeHtml(meta.majorName) + ' (' + meta.admissionCode + ') → Network Engineer</h1>' +
        '</div>' +
      '</div>' +
      '<div class="tabs-bar">' +
        '<button class="tab-btn' + (viewState.uetTab === 'overview' ? ' active' : '') + '" data-uettab="overview">1. Chiến lược CN8 &amp; 135 TC</button>' +
        '<button class="tab-btn' + (viewState.uetTab === 'semesters' ? ' active' : '') + '" data-uettab="semesters">2. Tiến trình 8 Học kỳ (HK1 → HK8)</button>' +
        '<button class="tab-btn' + (viewState.uetTab === 'electives' ? ' active' : '') + '" data-uettab="electives">3. Bộ Tư Vấn Chọn Môn Tự Chọn (36 TC)</button>' +
      '</div>'
    );

    var bodyHtml = '';
    if (viewState.uetTab === 'overview') {
      var structRows = meta.structure.map(function (s) {
        return '<tr><td><strong>' + escapeHtml(s.block) + '</strong></td><td><span class="badge badge-blue">' + s.credits + ' TC</span></td><td>' + escapeHtml(s.detail) + '</td></tr>';
      }).join('');
      bodyHtml = (
        '<div class="analogy-box" style="margin-top:0;"><h4>🚀 ' + escapeHtml(UETData.strategySummary.title) + '</h4>' +
          UETData.strategySummary.points.map(function (pt) { return '<div style="margin-top:10px;"><strong>' + escapeHtml(pt.heading) + ':</strong> ' + escapeHtml(pt.text) + '</div>'; }).join('') +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-top:0;">Cấu trúc chính thức Khung Đào tạo CN8 (Mã ngành ' + meta.majorCode + ' — ' + meta.totalCredits + ' tín chỉ)</h3>' +
          '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Khối kiến thức</th><th>Số TC</th><th>Chi tiết các học phần (Khóa QH-2025)</th></tr></thead><tbody>' + structRows + '</tbody></table></div>' +
          '<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">' +
            '<button class="btn btn-primary" data-jump-uet="electives">👉 Mở Bộ Tư Vấn Chọn 36 TC Tự Chọn</button>' +
            '<button class="btn btn-secondary" data-jump-uet="semesters">📅 Xem Lộ trình Từng Học kỳ (HK1–HK8)</button>' +
          '</div>' +
        '</div>'
      );
    } else if (viewState.uetTab === 'semesters') {
      bodyHtml = UETData.semesters.map(function (sem) {
        var coursesHtml = sem.courses.map(function (c) {
          var checked = Boolean(st.uetCompletedCourses[c.code]);
          return (
            '<div class="elective-card ' + (checked ? 'selected' : '') + '" style="margin-bottom:8px;padding:12px;" data-uet-course="' + escapeHtml(c.code) + '">' +
              '<input type="checkbox" class="step-checkbox" style="margin-top:3px;"' + (checked ? ' checked' : '') + '>' +
              '<div style="flex:1;">' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><code>' + escapeHtml(c.code) + '</code><strong>' + escapeHtml(c.name) + '</strong><span class="badge badge-neutral">' + c.credits + ' TC</span><span class="badge badge-blue">' + escapeHtml(c.type) + '</span></div>' +
                '<div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">' + escapeHtml(c.relevance) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');
        return '<div class="card" style="margin-bottom:16px;"><h3 style="margin:0 0 4px;">' + escapeHtml(sem.name) + '</h3><p style="margin:0 0 10px;color:var(--text-secondary);font-size:14px;"><strong>Trọng tâm kỳ:</strong> ' + escapeHtml(sem.focus) + '</p><div class="key-takeaway" style="margin:0 0 12px;"><strong>🎯 Mục tiêu song hành cùng App:</strong> ' + escapeHtml(sem.appGoal) + '</div>' + coursesHtml + '</div>';
      }).join('');
    } else {
      var fCred = (plan.foundation || []).length * 3;
      var cCred = (plan.core || []).length * 3;
      var sCred = (plan.supplementary || []).length * 3;
      var presetsHtml = UETData.presets.map(function (pr) {
        var isCur = plan.trackPreset === pr.id;
        return (
          '<div class="card card-compact" style="border:' + (isCur ? '2px solid var(--accent)' : '1px solid var(--border-color)') + ';">' +
            '<span class="badge ' + (isCur ? 'badge-blue' : 'badge-neutral') + '">' + escapeHtml(pr.badge) + '</span>' +
            '<h4 style="margin:8px 0 6px;">' + escapeHtml(pr.name) + '</h4>' +
            '<p style="font-size:13px;color:var(--text-secondary);margin:0 0 12px;">' + escapeHtml(pr.description) + '</p>' +
            '<button class="btn btn-sm ' + (isCur ? 'btn-primary' : 'btn-secondary') + ' apply-preset-btn" data-preset="' + pr.id + '">' + (isCur ? '✓ Đang áp dụng lộ trình này' : 'Áp dụng lộ trình này') + '</button>' +
          '</div>'
        );
      }).join('');
      var renderBucket = function (bucketKey, bucketData) {
        var chosenList = plan[bucketKey] || [];
        var cards = bucketData.courses.map(function (c) {
          var isSel = chosenList.indexOf(c.code) !== -1;
          var starCls = c.stars >= 5 ? 'badge-green' : (c.stars >= 4 ? 'badge-blue' : 'badge-neutral');
          return (
            '<div class="elective-card ' + (isSel ? 'selected' : '') + '" data-bucket="' + bucketKey + '" data-code="' + escapeHtml(c.code) + '">' +
              '<input type="checkbox" class="step-checkbox" style="margin-top:3px;"' + (isSel ? ' checked' : '') + '>' +
              '<div style="flex:1;">' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><code>' + escapeHtml(c.code) + '</code><strong>' + escapeHtml(c.name) + '</strong><span class="badge badge-neutral">' + c.credits + ' TC • ' + escapeHtml(c.semester) + '</span><span class="badge ' + starCls + '">' + escapeHtml(c.tag) + '</span></div>' +
                '<div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Tiên quyết: ' + escapeHtml(c.prereq) + '</div>' +
                '<div style="font-size:13.5px;color:var(--text-secondary);margin-top:5px;">' + escapeHtml(c.reason) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');
        return '<div class="card" style="margin-bottom:18px;"><h3 style="margin-top:0;">' + escapeHtml(bucketData.title) + '</h3><div style="display:flex;flex-direction:column;gap:10px;">' + cards + '</div></div>';
      };
      bodyHtml = (
        '<div class="credit-sticky-bar"><div style="font-weight:700;">📊 Bộ đếm Tín chỉ Tự chọn đã chọn:</div><div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          '<span class="badge ' + (fCred === 3 ? 'badge-green' : 'badge-amber') + '">Cơ sở ngành (II.1.2): ' + fCred + ' / 3 TC</span>' +
          '<span class="badge ' + (cCred === 30 ? 'badge-green' : (cCred > 30 ? 'badge-red' : 'badge-amber')) + '">Cốt lõi ngành (II.2.2): ' + cCred + ' / 30 TC</span>' +
          '<span class="badge ' + (sCred === 3 ? 'badge-green' : 'badge-amber') + '">Bổ trợ / Liên ngành (III): ' + sCred + ' / 3 TC</span>' +
        '</div></div>' +
        '<div class="section-header" style="margin-top:0;"><h3 class="section-title">Chọn nhanh 1 trong 3 Định hướng Tự chọn Tối ưu</h3></div>' +
        '<div class="grid-3" style="margin-bottom:20px;">' + presetsHtml + '</div>' +
        renderBucket('foundation', UETData.electiveBuckets.foundation) +
        renderBucket('core', UETData.electiveBuckets.core) +
        renderBucket('supplementary', UETData.electiveBuckets.supplementary)
      );
    }

    main.innerHTML = tabsHtml + bodyHtml;
    main.querySelectorAll('[data-uettab]').forEach(function (btn) { btn.addEventListener('click', function () { viewState.uetTab = btn.getAttribute('data-uettab'); renderUETPage(main); }); });
    main.querySelectorAll('[data-jump-uet]').forEach(function (btn) { btn.addEventListener('click', function () { viewState.uetTab = btn.getAttribute('data-jump-uet'); renderUETPage(main); }); });
    main.querySelectorAll('[data-uet-course]').forEach(function (card) { card.addEventListener('click', function () { State.toggleUETCourseDone(card.getAttribute('data-uet-course')); renderUETPage(main); }); });
    main.querySelectorAll('.apply-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pr = UETData.presets.find(function (p) { return p.id === btn.getAttribute('data-preset'); });
        if (pr) { State.applyElectivePreset(pr); showToast('Đã áp dụng: ' + pr.name); renderUETPage(main); }
      });
    });
    main.querySelectorAll('[data-bucket]').forEach(function (card) { card.addEventListener('click', function () { State.toggleElectiveChoice(card.getAttribute('data-bucket'), card.getAttribute('data-code')); renderUETPage(main); }); });
  }

  // ============================================================================
  // View 6: Tools & Cheatsheet
  // ============================================================================
  function renderToolsPage(main, subtool) {
    var activeTool = subtool || 'subnet';
    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">🧰 Bộ Công Cụ Thực Hành &amp; Tra Cứu Nhanh</h1></div>' +
      '<div class="tabs-bar">' +
        '<a href="#/tools/subnet" class="tab-btn' + (activeTool === 'subnet' ? ' active' : '') + '">Subnetting &amp; VLSM</a>' +
        '<a href="#/tools/ios-cli" class="tab-btn' + (activeTool === 'ios-cli' ? ' active' : '') + '">Cisco IOS Simulator</a>' +
        '<a href="#/tools/cheatsheet" class="tab-btn' + (activeTool === 'cheatsheet' ? ' active' : '') + '">Bảng Lệnh &amp; Từ điển A–Z</a>' +
      '</div><div id="tool-mount"></div>'
    );
    var mount = main.querySelector('#tool-mount');
    if (activeTool === 'subnet' && window.NetEng.SubnetTool) window.NetEng.SubnetTool.render(mount);
    else if (activeTool === 'ios-cli' && window.NetEng.IOSSandbox) window.NetEng.IOSSandbox.render(mount);
    else renderCheatsheetAndGlossary(mount);
  }

  function renderCheatsheetAndGlossary(mount) {
    var cats = ['Tất cả'];
    Cheatsheet.forEach(function (c) { if (cats.indexOf(c.category) === -1) cats.push(c.category); });
    var q = (viewState.cheatQuery || '').toLowerCase().trim();
    var filteredCmds = Cheatsheet.filter(function (item) {
      return (viewState.cheatCategory === 'Tất cả' || item.category === viewState.cheatCategory) &&
             (!q || item.cmd.toLowerCase().indexOf(q) !== -1 || item.desc.toLowerCase().indexOf(q) !== -1);
    });
    var filteredGlossary = Glossary.filter(function (g) {
      return !q || g.term.toLowerCase().indexOf(q) !== -1 || g.def.toLowerCase().indexOf(q) !== -1;
    });
    var cmdRows = filteredCmds.map(function (c) {
      return '<tr><td><code>' + escapeHtml(c.cmd) + '</code><div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">Mode: ' + escapeHtml(c.mode) + '</div></td><td>' + escapeHtml(c.desc) + '</td><td><pre style="margin:0;font-family:var(--font-mono);font-size:12px;white-space:pre-wrap;">' + escapeHtml(c.example) + '</pre></td><td><button class="btn btn-secondary btn-sm cli-copy-btn" data-copy="' + escapeHtml(c.example) + '">Copy</button></td></tr>';
    }).join('');
    var glossaryCards = filteredGlossary.map(function (g) {
      return '<div class="card card-compact"><strong style="color:var(--accent);">' + escapeHtml(g.term) + '</strong><p style="margin:6px 0 0;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(g.def) + '</p></div>';
    }).join('');

    mount.innerHTML = (
      '<div class="card card-compact" style="margin-bottom:16px;">' +
        '<input id="cheat-search-input" class="form-input" style="max-width:360px;margin-bottom:10px;" value="' + escapeHtml(viewState.cheatQuery) + '" placeholder="Lọc lệnh Cisco IOS / Linux hoặc thuật ngữ...">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + cats.map(function (c) { return '<button class="btn btn-sm ' + (viewState.cheatCategory === c ? 'btn-primary' : 'btn-secondary') + '" data-ccat="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="card" style="margin-bottom:22px;"><h3 style="margin-top:0;">Bảng Tra Cứu Lệnh (' + filteredCmds.length + ' lệnh)</h3><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Câu lệnh</th><th>Công dụng</th><th>Ví dụ</th><th>Copy</th></tr></thead><tbody>' + (cmdRows || '<tr><td colspan="4">Không tìm thấy.</td></tr>') + '</tbody></table></div></div>' +
      '<div class="section-header"><h3 class="section-title">📚 Từ Điển Thuật Ngữ Mạng (' + filteredGlossary.length + ' mục)</h3></div>' +
      '<div class="grid-2">' + glossaryCards + '</div>'
    );
    bindCopyButtons(mount);
    var searchEl = mount.querySelector('#cheat-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        viewState.cheatQuery = searchEl.value;
        var pos = searchEl.selectionStart;
        renderCheatsheetAndGlossary(mount);
        var nextIn = mount.querySelector('#cheat-search-input');
        if (nextIn) { nextIn.focus(); nextIn.setSelectionRange(pos, pos); }
      });
    }
    mount.querySelectorAll('[data-ccat]').forEach(function (btn) { btn.addEventListener('click', function () { viewState.cheatCategory = btn.getAttribute('data-ccat'); renderCheatsheetAndGlossary(mount); }); });
  }

  // ============================================================================
  // View 7: Deploy GitHub Pages & Cloud Supabase Auth Sync
  // ============================================================================
  function renderDeployPage(main) {
    var gitCmds = [
      { cmd: 'cd "d:\\DELL\\Documents\\Random projects\\uet-neteng-roadmap"', desc: 'Mở Terminal tại thư mục dự án' },
      { cmd: 'git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/uet-neteng-roadmap.git', desc: 'Liên kết với Repository trống trên GitHub' },
      { cmd: 'git push -u origin main', desc: 'Đẩy toàn bộ mã nguồn App lên GitHub!' }
    ];

    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">🚀 Deploy Web (GitHub Pages / Vercel) &amp; Đồng Bộ User Cloud</h1></div>' +
      '<div class="beginner-bridge" style="margin-top:0;">' +
        '<strong>✅ Kiến trúc Static + BaaS sẵn sàng 100%:</strong> App hoạt động ngay trên trình duyệt với <code>.nojekyll</code>, GitHub Actions, <code>vercel.json</code>, và đã tích hợp sẵn hệ thống <strong>Đăng ký / Đăng nhập User</strong> hỗ trợ cả lưu tách biệt từng User trên trình duyệt lẫn đồng bộ đa thiết bị lên <strong>Supabase Cloud (Miễn phí)</strong>!' +
      '</div>' +

      '<div class="card" style="margin-bottom:18px;">' +
        '<h3 style="margin-top:0;">Bước 1: Bật Lưu Tiến Trình User Trên Cloud (Supabase Free — 2 phút)</h3>' +
        '<ol style="color:var(--text-secondary);">' +
          '<li>Đăng ký tài khoản miễn phí tại <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">supabase.com</a> → <strong>New Project</strong>.</li>' +
          '<li>Vào mục <strong>SQL Editor</strong> ở thanh trái Supabase → dán đoạn SQL tạo bảng <code>user_progress</code> kèm bảo mật Row-Level Security (mỗi user chỉ đọc/ghi đúng dữ liệu của mình) và bấm <strong>Run</strong>:</li>' +
        '</ol>' +
        renderCLIBlock([{ cmd: CloudConfig.SUPABASE_SETUP_SQL, desc: 'Chạy 1 lần trong Supabase SQL Editor' }], 'SQL Tạo Bảng Lưu Tiến Trình User') +
        '<p style="font-size:13.8px;color:var(--text-secondary);margin:10px 0 12px;">3. Vào <strong>Project Settings → API</strong> copy <code>Project URL</code> và <code>anon public key</code> dán vào file <code>js/cloud-config.js</code> (hoặc bấm nút dưới đây để nhập trực tiếp trong App). Sau khi deploy, mọi bạn sinh viên chỉ cần đăng ký bằng Email là tiến trình tự động đồng bộ xuyên máy tính &amp; điện thoại!</p>' +
        '<button id="deploy-open-cloud-btn" class="btn btn-primary btn-sm">☁️ Mở Cấu Hình Kết Nối Cloud Ngay</button>' +
      '</div>' +

      '<div class="card" style="margin-bottom:18px;">' +
        '<h3 style="margin-top:0;">Bước 2: Đẩy lên GitHub &amp; Bật GitHub Pages / Vercel</h3>' +
        renderCLIBlock(gitCmds, 'Push GitHub Repo') +
        '<div class="grid-2" style="margin-top:14px;">' +
          '<div class="card card-compact"><span class="badge badge-blue">GitHub Pages</span><p style="font-size:13.5px;color:var(--text-secondary);margin:8px 0 0;">Vào <strong>Settings → Pages → Source: GitHub Actions</strong> (hoặc branch <code>main</code>). Link web <code>https://&lt;user&gt;.github.io/uet-neteng-roadmap/</code> sẵn sàng sau 30 giây.</p></div>' +
          '<div class="card card-compact"><span class="badge badge-purple">Vercel / Netlify</span><p style="font-size:13.5px;color:var(--text-secondary);margin:8px 0 0;">Import repository từ GitHub và nhấn <strong>Deploy</strong> (không cần Build Command, giữ nguyên thư mục gốc).</p></div>' +
        '</div>' +
      '</div>'
    );
    bindCopyButtons(main);
    var cloudBtn = main.querySelector('#deploy-open-cloud-btn');
    if (cloudBtn) {
      cloudBtn.addEventListener('click', function () { openAuthModal('cloud'); });
    }
  }

  // ============================================================================
  // Search, Modals & Hash Router
  // ============================================================================
  function bindCopyButtons(root) {
    root.querySelectorAll('.cli-copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        copyText(btn.getAttribute('data-copy') || '', btn);
      });
    });
  }

  function setupGlobalSearch() {
    var input = document.getElementById('global-search');
    var dropdown = document.getElementById('search-results');
    if (!input || !dropdown) return;

    function buildResults(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }
      var results = [];
      AllLessons.forEach(function (l) {
        if ((l.title + ' ' + l.subtitle + ' ' + l.uetLink).toLowerCase().indexOf(q) !== -1) {
          results.push({ type: 'Bài ' + l.order, title: l.title, sub: l.subtitle, hash: '#/lesson/' + l.id });
        }
      });
      AllLabs.forEach(function (lab) {
        if ((lab.title + ' ' + lab.subtitle).toLowerCase().indexOf(q) !== -1) {
          results.push({ type: 'Lab ' + lab.order, title: lab.title, sub: lab.subtitle, hash: '#/lab/' + lab.id });
        }
      });
      Cheatsheet.forEach(function (c) {
        if ((c.cmd + ' ' + c.desc).toLowerCase().indexOf(q) !== -1) {
          results.push({ type: 'Lệnh IOS', title: c.cmd, sub: c.desc, hash: '#/tools/cheatsheet' });
        }
      });
      ['foundation', 'core', 'supplementary'].forEach(function (bk) {
        UETData.electiveBuckets[bk].courses.forEach(function (c) {
          if ((c.code + ' ' + c.name + ' ' + c.reason).toLowerCase().indexOf(q) !== -1) {
            results.push({ type: 'Môn UET', title: c.code + ' – ' + c.name, sub: c.tag, hash: '#/uet-cn8' });
          }
        });
      });

      var top = results.slice(0, 12);
      if (top.length === 0) {
        dropdown.innerHTML = '<div style="padding:12px 14px;font-size:13.5px;color:var(--text-muted);">Không tìm thấy kết quả cho "' + escapeHtml(query) + '"</div>';
      } else {
        dropdown.innerHTML = top.map(function (r) {
          return '<div class="search-result-item" data-href="' + r.hash + '"><span class="search-result-type">' + escapeHtml(r.type) + '</span><div style="min-width:0;"><div style="font-weight:700;font-size:13.5px;">' + escapeHtml(r.title) + '</div><div style="font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(r.sub) + '</div></div></div>';
        }).join('');
      }
      dropdown.classList.add('open');
      dropdown.querySelectorAll('.search-result-item').forEach(function (item) {
        item.addEventListener('click', function () {
          var target = item.getAttribute('data-href');
          if (target === '#/uet-cn8') viewState.uetTab = 'electives';
          if (target === '#/tools/cheatsheet') viewState.cheatQuery = query;
          location.hash = target;
          dropdown.classList.remove('open');
        });
      });
    }

    input.addEventListener('input', function () { buildResults(input.value); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search-box-wrap')) dropdown.classList.remove('open'); });
  }

  function setupModalsAndDrawer() {
    var sidebar = document.getElementById('sidebar');
    var backdrop = document.getElementById('sidebar-backdrop');
    var menuToggle = document.getElementById('menu-toggle');
    function closeDrawer() { sidebar.classList.remove('open'); backdrop.classList.remove('open'); }
    if (menuToggle) menuToggle.addEventListener('click', function () { sidebar.classList.toggle('open'); backdrop.classList.toggle('open'); });
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(function (el) { el.addEventListener('click', closeDrawer); });

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', function () { State.toggleTheme(); syncChrome(getCurrentRouteKey()); });

    var userChip = document.getElementById('user-account-btn');
    if (userChip) userChip.addEventListener('click', function () { openAuthModal(); });

    var authModal = document.getElementById('auth-modal');
    var authClose = document.getElementById('auth-close-btn');
    if (authClose) authClose.addEventListener('click', function () { authModal.classList.remove('open'); });
    if (authModal) authModal.addEventListener('click', function (e) { if (e.target === authModal) authModal.classList.remove('open'); });

    var modal = document.getElementById('backup-modal');
    var openBtn = document.getElementById('backup-open-btn');
    var closeBtn = document.getElementById('backup-close-btn');
    if (openBtn) openBtn.addEventListener('click', function () { modal.classList.add('open'); });
    if (closeBtn) closeBtn.addEventListener('click', function () { modal.classList.remove('open'); });
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('open'); });

    var expBtn = document.getElementById('export-json-btn');
    if (expBtn) expBtn.addEventListener('click', function () { State.exportJSON(); showToast('Đã tải xuống file JSON!'); });

    var fileIn = document.getElementById('import-json-file');
    if (fileIn) {
      fileIn.addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            State.importJSON(String(reader.result || ''));
            modal.classList.remove('open');
            showToast('Khôi phục tiến độ từ file thành công!');
            route();
          } catch (err) { showToast('Lỗi: File JSON không đúng định dạng!'); }
        };
        reader.readAsText(file);
      });
    }

    var textBtn = document.getElementById('import-json-text-btn');
    if (textBtn) {
      textBtn.addEventListener('click', function () {
        var txt = (document.getElementById('import-json-text').value || '').trim();
        if (!txt) return;
        try {
          State.importJSON(txt);
          modal.classList.remove('open');
          showToast('Đã khôi phục tiến độ!');
          route();
        } catch (err) { showToast('Lỗi: Văn bản JSON không hợp lệ!'); }
      });
    }

    var resetBtn = document.getElementById('reset-all-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.confirm('Bạn có chắc muốn xóa toàn bộ tiến độ của tài khoản hiện tại để bắt đầu lại từ 0?')) {
          State.resetAll();
          modal.classList.remove('open');
          showToast('Đã đặt lại tiến độ tài khoản hiện tại.');
          route();
        }
      });
    }
  }

  function getCurrentRouteKey() {
    var h = (location.hash || '#/dashboard').replace(/^#\/?/, '');
    var parts = h.split('/');
    var head = parts[0] || 'dashboard';
    if (head === 'tools') {
      if (parts[1] === 'ios-cli') return 'tools-ios';
      if (parts[1] === 'cheatsheet') return 'tools-cheatsheet';
      return 'tools-subnet';
    }
    return head;
  }

  function route() {
    var main = document.getElementById('app-main');
    if (!main) return;
    var hash = (location.hash || '#/dashboard').replace(/^#\/?/, '');
    var parts = hash.split('/');
    var section = parts[0] || 'dashboard';
    var param = parts[1] || '';

    if (section === 'dashboard') renderDashboard(main);
    else if (section === 'lessons') renderLessonsCatalog(main);
    else if (section === 'lesson') renderLessonDetail(main, param);
    else if (section === 'labs') renderLabsCatalog(main);
    else if (section === 'lab') renderLabDetail(main, param);
    else if (section === 'sources') renderSourcesPage(main);
    else if (section === 'uet-cn8') renderUETPage(main);
    else if (section === 'tools') renderToolsPage(main, param || 'subnet');
    else if (section === 'deploy') renderDeployPage(main);
    else renderDashboard(main);

    syncChrome(getCurrentRouteKey());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function init() {
    CloudConfig = window.NetEng.CloudConfig;
    Auth = window.NetEng.Auth;
    State = window.NetEng.State;
    UETData = window.NetEng.UETData;
    AcademicCatalog = window.NetEng.AcademicCatalog;
    Phases = [window.NetEng.Phase1, window.NetEng.Phase2, window.NetEng.Phase3, window.NetEng.Phase4].filter(Boolean);
    AllLessons = [];
    Phases.forEach(function (ph) { AllLessons = AllLessons.concat(ph.lessons || []); });
    AllLabs = [].concat(window.NetEng.LabsPart1 || [], window.NetEng.LabsPart2 || []);
    Cheatsheet = window.NetEng.CLICheatsheet || [];
    Glossary = window.NetEng.Glossary || [];

    hydrateStaticIcons();
    Auth.init();
    State.init();

    Auth.subscribe(function () { syncChrome(getCurrentRouteKey()); });
    State.subscribe(function () { syncChrome(getCurrentRouteKey()); });

    setupGlobalSearch();
    setupModalsAndDrawer();

    if (!location.hash) location.hash = '#/dashboard';
    window.addEventListener('hashchange', route);
    route();
  }

  window.NetEng.App = {
    init: init,
    showToast: showToast,
    escapeHtml: escapeHtml,
    openAuthModal: openAuthModal
  };

  document.addEventListener('DOMContentLoaded', init);
})();
