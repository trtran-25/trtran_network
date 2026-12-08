(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  var State, UETData, Phases, AllLessons, AllLabs, Cheatsheet, Glossary;

  var viewState = {
    labDifficultyFilter: 'Tất cả',
    labStatusFilter: 'Tất cả',
    uetTab: 'overview', // overview | semesters | electives
    cheatCategory: 'Tất cả',
    cheatQuery: '',
    quizSelection: {} // { [lessonId]: { [qIdx]: selectedIdx, submitted: boolean } }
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
    }, 2400);
  }

  function copyText(text, btn) {
    var done = function () {
      showToast('Đã copy lệnh vào Clipboard!');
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

  // ============================================================================
  // Inline SVG Topology & Concept Diagram Renderer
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
      var stroke = isTrunk ? '#0284c7' : (isDashed ? '#f59e0b' : '#64748b');
      var strokeW = isTrunk ? 3.5 : 2;
      var dash = isDashed ? 'stroke-dasharray="6,5"' : '';
      var mx = (a.x + b.x) / 2;
      var my = (a.y + b.y) / 2 - 7;
      var lbl = lnk.label ? (
        '<rect x="' + (mx - 42) + '" y="' + (my - 11) + '" width="84" height="15" rx="4" fill="var(--bg-surface)" stroke="var(--border-color)" stroke-width="0.8" />' +
        '<text x="' + mx + '" y="' + my + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-secondary)">' + escapeHtml(lnk.label) + '</text>'
      ) : '';
      return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + stroke + '" stroke-width="' + strokeW + '" ' + dash + ' />' + lbl;
    }).join('');

    var nodesSvg = diag.nodes.map(function (n) {
      var shape = '';
      var color = '#0284c7';
      if (n.type === 'router') {
        color = '#0284c7';
        shape = '<circle cx="' + n.x + '" cy="' + n.y + '" r="22" fill="#0369a1" stroke="#38bdf8" stroke-width="2.5" />' +
                '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">RTR</text>';
      } else if (n.type === 'switch') {
        color = '#4f46e5';
        shape = '<rect x="' + (n.x - 24) + '" y="' + (n.y - 16) + '" width="48" height="32" rx="6" fill="#4338ca" stroke="#818cf8" stroke-width="2.5" />' +
                '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">SW</text>';
      } else if (n.type === 'server') {
        color = '#059669';
        shape = '<rect x="' + (n.x - 18) + '" y="' + (n.y - 20) + '" width="36" height="40" rx="5" fill="#047857" stroke="#34d399" stroke-width="2" />' +
                '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">SRV</text>';
      } else if (n.type === 'cloud') {
        color = '#64748b';
        shape = '<ellipse cx="' + n.x + '" cy="' + n.y + '" rx="30" ry="20" fill="#334155" stroke="#94a3b8" stroke-width="2" />' +
                '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">CLOUD</text>';
      } else if (n.type === 'firewall') {
        color = '#dc2626';
        shape = '<rect x="' + (n.x - 20) + '" y="' + (n.y - 18) + '" width="40" height="36" rx="5" fill="#b91c1c" stroke="#f87171" stroke-width="2" />' +
                '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">FW</text>';
      } else if (n.type === 'ap') {
        color = '#7c3aed';
        shape = '<circle cx="' + n.x + '" cy="' + n.y + '" r="20" fill="#6d28d9" stroke="#a78bfa" stroke-width="2" />' +
                '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">WiFi</text>';
      } else {
        color = '#0f172a';
        shape = '<rect x="' + (n.x - 20) + '" y="' + (n.y - 16) + '" width="40" height="28" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="2" />' +
                '<text x="' + n.x + '" y="' + (n.y + 3) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e2e8f0">PC</text>';
      }

      var labelY = n.y + 34;
      var subY = n.y + 47;
      return (
        '<g>' +
          shape +
          '<text x="' + n.x + '" y="' + labelY + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">' + escapeHtml(n.label) + '</text>' +
          (n.sub ? '<text x="' + n.x + '" y="' + subY + '" text-anchor="middle" font-size="10" fill="var(--text-muted)">' + escapeHtml(n.sub) + '</text>' : '') +
        '</g>'
      );
    }).join('');

    return (
      '<div class="topology-box">' +
        '<div class="topology-header"><span>🗺️ ' + escapeHtml(title || 'Sơ đồ trực quan (Topology)') + '</span><span class="badge badge-blue">SVG Sơ đồ</span></div>' +
        '<svg class="topology-svg" viewBox="0 0 ' + w + ' ' + (h + 24) + '" role="img" aria-label="Sơ đồ mạng">' +
          linksSvg + nodesSvg +
        '</svg>' +
        (diag.caption ? '<div class="topology-caption">' + escapeHtml(diag.caption) + '</div>' : '') +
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
          '<button class="cli-copy-btn" data-copy="' + escapeHtml(rawToCopy) + '">📋 Copy lệnh</button>' +
        '</div>' +
        '<div class="cli-lines">' + linesHtml + '</div>' +
      '</div>'
    );
  }

  // ============================================================================
  // Sidebar & Topbar Status Sync
  // ============================================================================
  function syncChrome(currentRoute) {
    var st = State.get();
    var stats = State.getStats(AllLessons.length, AllLabs.length);

    document.getElementById('nav-lessons-badge').textContent = stats.lessonsDone + '/' + stats.totalLessons;
    document.getElementById('nav-labs-badge').textContent = stats.labsDone + '/' + stats.totalLabs;
    document.getElementById('sidebar-rank-title').textContent = stats.rankTitle;
    document.getElementById('sidebar-progress-fill').style.width = stats.overallPercent + '%';
    document.getElementById('sidebar-progress-text').textContent = stats.overallPercent + '% hoàn thành • ' + stats.xp + ' XP';

    document.getElementById('topbar-xp').textContent = '⚡ ' + stats.xp + ' XP';
    document.getElementById('topbar-streak').textContent = '🔥 ' + stats.streak + ' ngày';

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.textContent = st.theme === 'dark' ? '☀️ Sáng' : '🌙 Tối';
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
  // View 1: Dashboard
  // ============================================================================
  function renderDashboard(main) {
    var st = State.get();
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
          '<p style="font-size:14px;color:var(--text-secondary);margin:0 0 14px;">' + escapeHtml(ph.description) + '</p>' +
          '<div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill ' + (pct === 100 ? 'green' : '') + '" style="width:' + pct + '%;"></div></div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="font-size:13px;color:var(--text-muted);font-weight:600;">' + pct + '% hoàn thành</span>' +
            '<a href="#/lesson/' + firstPending.id + '" class="btn btn-secondary btn-sm">' + (done === 0 ? 'Bắt đầu học →' : 'Học tiếp →') + '</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<section class="hero-banner">' +
        '<div>' +
          '<span class="badge" style="background:rgba(56,189,248,0.22);color:#7dd3fc;">Dành riêng cho Sinh viên UET-VNU Khóa QH-2025 • Ngành CN8</span>' +
          '<h1>Lộ trình từ Con Số 0 thành Network Engineer Thực Chiến</h1>' +
          '<p>Học tuần tự 16 bài lý thuyết siêu dễ hiểu, tự tay dựng mạng trên Cisco Packet Tracer qua 13 bài Lab hướng dẫn từng cú click chuột, kèm lộ trình 8 học kỳ &amp; tư vấn chọn 36 tín chỉ tự chọn chuẩn tại UET.</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<a href="' + escapeHtml(resumeHref) + '" class="btn btn-primary">▶ ' + escapeHtml(resumeLabel) + '</a>' +
            '<a href="#/lab/lab-00" class="btn btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.25);">🖧 Cài &amp; Học Packet Tracer (Lab 0)</a>' +
            '<a href="#/uet-cn8" class="btn btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.25);">🎓 Tư vấn môn tự chọn CN8</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero-ring-card">' +
          '<div class="ring-wrap">' +
            '<svg width="108" height="108" viewBox="0 0 108 108">' +
              '<circle cx="54" cy="54" r="' + radius + '" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="9" />' +
              '<circle cx="54" cy="54" r="' + radius + '" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + offset + '" transform="rotate(-90 54 54)" />' +
            '</svg>' +
            '<div class="ring-center-text">' + stats.overallPercent + '%<span class="ring-center-sub">Tổng tiến độ</span></div>' +
          '</div>' +
          '<div style="font-size:12px;color:#cbd5e1;margin-top:8px;text-align:center;">' + escapeHtml(stats.rankTitle) + '</div>' +
        '</div>' +
      '</section>' +

      '<div class="stats-grid">' +
        '<div class="stat-card"><div class="stat-label">Lý thuyết đã hoàn thành</div><div class="stat-value">' + stats.lessonsDone + ' / ' + stats.totalLessons + '</div><div class="stat-sub">Mỗi bài xong +100 XP</div></div>' +
        '<div class="stat-card"><div class="stat-label">Lab Packet Tracer</div><div class="stat-value">' + stats.labsDone + ' / ' + stats.totalLabs + '</div><div class="stat-sub">Mỗi Lab hoàn chỉnh +150 XP</div></div>' +
        '<div class="stat-card"><div class="stat-label">Bài kiểm tra đạt (&ge;60%)</div><div class="stat-value">' + stats.quizzesPassed + ' / ' + stats.totalLessons + '</div><div class="stat-sub">Thử thách CLI: ' + stats.iosDone + '/5 | Subnet: ' + stats.subnetCount + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Điểm XP &amp; Chuỗi học</div><div class="stat-value">' + stats.xp + ' XP</div><div class="stat-sub">Chuỗi: ' + stats.streak + ' ngày liên tiếp</div></div>' +
      '</div>' +

      '<div class="grid-2" style="margin-bottom:24px;">' +
        '<div class="card card-compact">' +
          '<span class="badge badge-blue">Bước tiếp theo được đề xuất (Lý thuyết)</span>' +
          '<h3 style="margin:8px 0 4px;">Bài ' + nextLesson.order + ': ' + escapeHtml(nextLesson.title) + '</h3>' +
          '<p style="font-size:13.5px;color:var(--text-secondary);margin:0 0 12px;">' + escapeHtml(nextLesson.subtitle) + '</p>' +
          '<a href="#/lesson/' + nextLesson.id + '" class="btn btn-primary btn-sm">Mở bài học (' + nextLesson.estimatedMinutes + ' phút) →</a>' +
        '</div>' +
        '<div class="card card-compact">' +
          '<span class="badge badge-indigo">Thực hành tiếp theo (Cisco Packet Tracer)</span>' +
          '<h3 style="margin:8px 0 4px;">' + escapeHtml(nextLab.title) + '</h3>' +
          '<p style="font-size:13.5px;color:var(--text-secondary);margin:0 0 12px;">' + escapeHtml(nextLab.subtitle) + '</p>' +
          '<a href="#/lab/' + nextLab.id + '" class="btn btn-primary btn-sm">Mở hướng dẫn Lab →</a>' +
        '</div>' +
      '</div>' +

      '<div class="section-header"><h2 class="section-title">4 Giai đoạn Chinh phục Từ Con Số 0 đến Kỹ sư Mạng</h2><a href="#/lessons" class="btn btn-secondary btn-sm">Xem danh sách 16 bài</a></div>' +
      '<div class="grid-2">' + phaseCardsHtml + '</div>' +

      '<div class="section-header"><h2 class="section-title">Công cụ Luyện tập Nhanh ngay trên Web</h2></div>' +
      '<div class="grid-3">' +
        '<div class="card card-compact"><h4>🧮 Máy tính &amp; Luyện Subnetting</h4><p style="font-size:13.5px;color:var(--text-secondary);">Tính bước nhảy, quy hoạch VLSM đa phòng ban và luyện phản xạ chia IP.</p><a href="#/tools/subnet" class="btn btn-secondary btn-sm">Mở Subnet Trainer →</a></div>' +
        '<div class="card card-compact"><h4>💻 Giả lập Cisco IOS CLI</h4><p style="font-size:13.5px;color:var(--text-secondary);">Tập gõ lệnh Switch SW1 &amp; Router R1 kèm 5 thử thách tự động chấm điểm.</p><a href="#/tools/ios-cli" class="btn btn-secondary btn-sm">Mở Terminal ảo →</a></div>' +
        '<div class="card card-compact"><h4>🎓 Cẩm nang UET CN8 (QH-2025)</h4><p style="font-size:13.5px;color:var(--text-secondary);">Lập kế hoạch 36 TC tự chọn chuẩn cho Network / Cloud / NetDevOps.</p><a href="#/uet-cn8" class="btn btn-secondary btn-sm">Xem lộ trình 135 TC →</a></div>' +
      '</div>'
    );
  }

  // ============================================================================
  // View 2: Lessons Catalog & Lesson Reader
  // ============================================================================
  function renderLessonsCatalog(main) {
    var html = '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">📘 16 Bài Lý Thuyết Từ Con Số 0 đến Chuyên Sâu</h1></div>';
    Phases.forEach(function (ph) {
      var done = ph.lessons.filter(function (l) { return State.isLessonComplete(l.id); }).length;
      html += (
        '<div class="card" style="margin-bottom:20px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
            '<div><span class="badge badge-blue">' + escapeHtml(ph.uetTag) + '</span><h2 style="margin:6px 0 4px;font-size:19px;">' + escapeHtml(ph.title) + '</h2></div>' +
            '<span class="badge ' + (done === ph.lessons.length ? 'badge-green' : 'badge-neutral') + '">' + done + '/' + ph.lessons.length + ' hoàn thành</span>' +
          '</div>' +
          '<p style="color:var(--text-secondary);font-size:14px;margin:0 0 14px;">' + escapeHtml(ph.description) + '</p>' +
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
                    '<div style="font-size:13px;color:var(--text-secondary);">' + escapeHtml(l.subtitle) + '</div>' +
                    '<div style="font-size:12px;color:var(--text-muted);margin-top:4px;">⏱ ~' + l.estimatedMinutes + ' phút • ' + l.quiz.length + ' câu Quiz' + qBadge + '</div>' +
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
      el.addEventListener('click', function () {
        location.hash = el.getAttribute('data-nav');
      });
    });
  }

  function renderLessonDetail(main, lessonId) {
    var idx = AllLessons.findIndex(function (l) { return l.id === lessonId; });
    if (idx === -1) {
      main.innerHTML = '<div class="card"><h2>Không tìm thấy bài học</h2><a href="#/lessons" class="btn btn-primary">Quay lại danh sách bài học</a></div>';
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

    var sectionsHtml = lesson.sections.map(function (sec) {
      return (
        '<section class="lesson-section">' +
          '<h3>' + escapeHtml(sec.heading) + '</h3>' +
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
          '<span class="btn btn-primary btn-sm">Mở Lab Packet Tracer →</span>' +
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

      return (
        '<div class="quiz-question">' +
          '<div style="font-weight:700;margin-bottom:8px;">Câu ' + (qIdx + 1) + ': ' + escapeHtml(q.question) + '</div>' +
          optsHtml +
          explHtml +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="breadcrumb">' +
        '<a href="#/dashboard">Dashboard</a> › <a href="#/lessons">16 Bài học</a> › <span>' + escapeHtml(phase ? phase.title : '') + '</span>' +
      '</div>' +

      '<div class="card" style="margin-bottom:18px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">' +
          '<div style="flex:1;min-width:240px;">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
              '<span class="badge badge-blue">Bài ' + lesson.order + ' / ' + AllLessons.length + '</span>' +
              '<span class="badge badge-indigo">⏱ ~' + lesson.estimatedMinutes + ' phút</span>' +
              '<span class="badge ' + (isDone ? 'badge-green' : 'badge-neutral') + '">' + (isDone ? '✓ Đã hoàn thành (+100 XP)' : 'Đang học') + '</span>' +
            '</div>' +
            '<h1 style="margin:0 0 6px;font-size:24px;line-height:1.3;">' + escapeHtml(lesson.title) + '</h1>' +
            '<p style="margin:0 0 8px;color:var(--text-secondary);">' + escapeHtml(lesson.subtitle) + '</p>' +
            '<div style="font-size:13px;color:var(--accent);font-weight:600;">🎓 Liên kết UET CN8: ' + escapeHtml(lesson.uetLink) + '</div>' +
          '</div>' +
          '<button id="toggle-lesson-done-btn" class="btn ' + (isDone ? 'btn-success' : 'btn-primary') + '">' +
            (isDone ? '✓ Đã hoàn thành bài này' : '○ Đánh dấu hoàn thành (+100 XP)') +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="analogy-box">' +
        '<h4>💡 ' + escapeHtml(lesson.analogy.title) + '</h4>' +
        '<p style="margin:0;">' + lesson.analogy.text + '</p>' +
      '</div>' +

      renderTopologySVG(lesson.diagram, 'Sơ đồ minh họa kiến thức Bài ' + lesson.order) +

      sectionsHtml +

      (lesson.cliPreview && lesson.cliPreview.length > 0
        ? '<h3 style="margin:22px 0 8px;">💻 Câu lệnh thực tế liên quan</h3>' + renderCLIBlock(lesson.cliPreview, 'Lệnh minh họa Bài ' + lesson.order)
        : '') +

      '<div class="mistakes-box">' +
        '<h4>⚠️ Những lỗi người mới hay mắc phải</h4>' +
        '<ul style="margin:0;padding-left:20px;">' +
          lesson.commonMistakes.map(function (m) { return '<li>' + escapeHtml(m) + '</li>'; }).join('') +
        '</ul>' +
      '</div>' +

      (linkedLabsHtml
        ? '<div class="section-header"><h3 class="section-title">🖧 Thực hành ngay trên Cisco Packet Tracer</h3></div><div style="display:flex;flex-direction:column;gap:10px;">' + linkedLabsHtml + '</div>'
        : '') +

      '<div class="quiz-box">' +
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

      '<div class="card card-compact" style="margin-bottom:22px;">' +
        '<h4 style="margin:0 0 8px;">📒 Ghi chú cá nhân (Tự động lưu)</h4>' +
        '<textarea id="lesson-note-input" class="notes-textarea" placeholder="Ghi lại điểm cần nhớ, câu hỏi cho giảng viên UET hoặc lệnh hay quên...">' + escapeHtml(State.getNote(lesson.id)) + '</textarea>' +
      '</div>' +

      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
        (prevLesson ? '<a href="#/lesson/' + prevLesson.id + '" class="btn btn-secondary">← Bài ' + prevLesson.order + ': ' + escapeHtml(prevLesson.title) + '</a>' : '<span></span>') +
        (nextLesson ? '<a href="#/lesson/' + nextLesson.id + '" class="btn btn-primary">Bài tiếp: ' + nextLesson.order + '. ' + escapeHtml(nextLesson.title) + ' →</a>' : '<a href="#/labs" class="btn btn-success">Chuyển sang thực hành Labs →</a>') +
      '</div>'
    );

    bindCopyButtons(main);

    var doneBtn = main.querySelector('#toggle-lesson-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var nowDone = State.toggleLessonComplete(lesson.id);
        showToast(nowDone ? 'Đã hoàn thành bài học (+100 XP)!' : 'Đã bỏ đánh dấu hoàn thành.');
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
        lesson.quiz.forEach(function (q, i) {
          if (cur.answers[i] === q.correctIndex) score++;
        });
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
      noteEl.addEventListener('input', function () {
        State.saveNote(lesson.id, noteEl.value);
      });
    }
  }

  // ============================================================================
  // View 3: Packet Tracer Labs Catalog & Step-by-Step Lab Runner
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
            '<div style="font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(lab.subtitle) + '</div>' +
          '</div>' +
          '<span class="btn btn-primary btn-sm">' + (done ? 'Xem lại →' : 'Thực hành →') + '</span>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">🖧 13 Bài Thực Hành Cisco Packet Tracer Từ A–Z (Lab 0 → Lab 12)</h1></div>' +
      '<div class="card card-compact" style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
          '<span style="font-size:13px;font-weight:700;">Độ khó:</span>' +
          diffs.map(function (d) {
            return '<button class="btn btn-sm ' + (viewState.labDifficultyFilter === d ? 'btn-primary' : 'btn-secondary') + '" data-diff="' + d + '">' + d + '</button>';
          }).join('') +
        '</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
          '<span style="font-size:13px;font-weight:700;">Trạng thái:</span>' +
          statsFilter.map(function (s) {
            return '<button class="btn btn-sm ' + (viewState.labStatusFilter === s ? 'btn-primary' : 'btn-secondary') + '" data-lstat="' + s + '">' + s + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:12px;">' + (cardsHtml || '<div class="card">Không có bài Lab nào khớp bộ lọc.</div>') + '</div>'
    );

    main.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () { location.hash = el.getAttribute('data-nav'); });
    });
    main.querySelectorAll('[data-diff]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.labDifficultyFilter = btn.getAttribute('data-diff');
        renderLabsCatalog(main);
      });
    });
    main.querySelectorAll('[data-lstat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.labStatusFilter = btn.getAttribute('data-lstat');
        renderLabsCatalog(main);
      });
    });
  }

  function renderLabDetail(main, labId) {
    var idx = AllLabs.findIndex(function (l) { return l.id === labId; });
    if (idx === -1) {
      main.innerHTML = '<div class="card"><h2>Không tìm thấy bài Lab</h2><a href="#/labs" class="btn btn-primary">Quay lại danh sách Lab</a></div>';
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

    var devicesRows = lab.devices.map(function (d) {
      return '<tr><td><strong>' + escapeHtml(d.model) + '</strong></td><td>' + d.qty + '</td><td>' + escapeHtml(d.note) + '</td></tr>';
    }).join('');

    var cablingRows = lab.cabling.map(function (c) {
      return '<tr><td><code>' + escapeHtml(c.from) + '</code></td><td><code>' + escapeHtml(c.to) + '</code></td><td>' + escapeHtml(c.cableType) + '</td></tr>';
    }).join('');

    var ipRows = lab.ipTable.map(function (row) {
      return '<tr><td><strong>' + escapeHtml(row.device) + '</strong></td><td><code>' + escapeHtml(row.iface) + '</code></td><td><code>' + escapeHtml(row.ip) + '</code></td><td><code>' + escapeHtml(row.mask) + '</code></td><td><code>' + escapeHtml(row.gateway) + '</code></td></tr>';
    }).join('');

    var stepsHtml = lab.steps.map(function (step) {
      var stepChecked = Boolean(checkedSteps[step.id]);
      return (
        '<div class="lab-step-card ' + (stepChecked ? 'step-done' : '') + '">' +
          '<div class="step-header-row">' +
            '<input type="checkbox" class="step-checkbox" data-stepid="' + step.id + '"' + (stepChecked ? ' checked' : '') + '>' +
            '<div style="flex:1;min-width:0;">' +
              '<h4 style="margin:0 0 6px;font-size:16px;">' + escapeHtml(step.title) + '</h4>' +
              '<p style="margin:0 0 10px;color:var(--text-secondary);">' + escapeHtml(step.instructions) + '</p>' +
              renderCLIBlock(step.commands, 'Lệnh thực hành Packet Tracer') +
              (step.tip ? '<div style="margin-top:8px;padding:8px 12px;border-radius:8px;background:var(--accent-soft);font-size:13.5px;"><strong>💡 Mẹo hay:</strong> ' + escapeHtml(step.tip) + '</div>' : '') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="breadcrumb"><a href="#/dashboard">Dashboard</a> › <a href="#/labs">13 Lab Packet Tracer</a> › <span>Lab ' + lab.order + '</span></div>' +

      '<div class="card" style="margin-bottom:18px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">' +
          '<div style="flex:1;min-width:250px;">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
              '<span class="badge badge-indigo">' + escapeHtml(lab.difficulty) + '</span>' +
              '<span class="badge badge-neutral">⏱ ~' + lab.estimatedMinutes + ' phút</span>' +
              '<span class="badge ' + (isDone ? 'badge-green' : 'badge-blue') + '">' + checkedCount + '/' + lab.steps.length + ' bước (' + pct + '%)</span>' +
            '</div>' +
            '<h1 style="margin:0 0 6px;font-size:24px;">' + escapeHtml(lab.title) + '</h1>' +
            '<p style="margin:0;color:var(--text-secondary);">' + escapeHtml(lab.subtitle) + '</p>' +
          '</div>' +
          '<button id="toggle-lab-done-btn" class="btn ' + (isDone ? 'btn-success' : 'btn-primary') + '">' +
            (isDone ? '✓ Đã hoàn thành Lab (+150 XP)' : '○ Hoàn thành Lab (+150 XP)') +
          '</button>' +
        '</div>' +
        '<div class="progress-track" style="margin-top:14px;"><div class="progress-fill green" style="width:' + pct + '%;"></div></div>' +
      '</div>' +

      renderTopologySVG(lab.topology, 'Sơ đồ đấu nối trong Cisco Packet Tracer (Lab ' + lab.order + ')') +

      '<div class="grid-2" style="margin-bottom:18px;">' +
        '<div class="card card-compact">' +
          '<h3 style="margin-top:0;">🎯 Mục tiêu bài Lab</h3>' +
          '<ul style="margin:0;padding-left:20px;color:var(--text-secondary);">' +
            lab.objectives.map(function (o) { return '<li>' + escapeHtml(o) + '</li>'; }).join('') +
          '</ul>' +
        '</div>' +
        '<div class="card card-compact">' +
          '<h3 style="margin-top:0;">📦 Thiết bị cần lấy trong Packet Tracer</h3>' +
          '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Model thiết bị</th><th>SL</th><th>Ghi chú</th></tr></thead><tbody>' + devicesRows + '</tbody></table></div>' +
        '</div>' +
      '</div>' +

      '<div class="card card-compact" style="margin-bottom:18px;">' +
        '<h3 style="margin-top:0;">🔌 Bảng Đi Dây Cổng-Sang-Cổng (Cabling)</h3>' +
        '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Đầu A</th><th>Đầu B</th><th>Loại dây trong Packet Tracer</th></tr></thead><tbody>' + cablingRows + '</tbody></table></div>' +
      '</div>' +

      '<div class="card card-compact" style="margin-bottom:20px;">' +
        '<h3 style="margin-top:0;">📋 Bảng Quy Hoạch Địa Chỉ IP (IP Addressing Table)</h3>' +
        '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Thiết bị</th><th>Cổng (Interface)</th><th>Địa chỉ IP</th><th>Subnet Mask</th><th>Default Gateway</th></tr></thead><tbody>' + ipRows + '</tbody></table></div>' +
      '</div>' +

      '<div class="section-header"><h2 class="section-title">🛠️ Các bước thực hành chi tiết (Tích dấu sau mỗi bước xong)</h2></div>' +
      stepsHtml +

      '<div class="grid-2" style="margin:18px 0;">' +
        '<div class="key-takeaway" style="margin:0;">' +
          '<h4 style="margin:0 0 8px;">✅ Tiêu chí nghiệm thu thành công</h4>' +
          '<ul style="margin:0;padding-left:20px;">' +
            lab.verification.map(function (v) { return '<li>' + escapeHtml(v) + '</li>'; }).join('') +
          '</ul>' +
        '</div>' +
        '<div class="mistakes-box" style="margin:0;">' +
          '<h4>🔧 Gặp lỗi? Cách sửa nhanh</h4>' +
          lab.troubleshooting.map(function (t) {
            return '<div style="margin-bottom:8px;"><strong>Triệu chứng:</strong> ' + escapeHtml(t.symptom) + '<br><strong>Nguyên nhân:</strong> ' + escapeHtml(t.cause) + '<br><strong>Cách sửa:</strong> ' + escapeHtml(t.fix) + '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="card card-compact" style="margin-bottom:22px;">' +
        '<h4 style="margin:0 0 8px;">📒 Nhật ký thực hành &amp; Ghi chú Lab (Tự động lưu)</h4>' +
        '<textarea id="lab-note-input" class="notes-textarea" placeholder="Ghi lại lỗi đã gặp hoặc kết quả kiểm tra khi chạy file .pkt...">' + escapeHtml(State.getNote(lab.id)) + '</textarea>' +
      '</div>' +

      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
        (prevLab ? '<a href="#/lab/' + prevLab.id + '" class="btn btn-secondary">← ' + escapeHtml(prevLab.title) + '</a>' : '<span></span>') +
        (nextLab ? '<a href="#/lab/' + nextLab.id + '" class="btn btn-primary">Lab tiếp: ' + escapeHtml(nextLab.title) + ' →</a>' : '<a href="#/tools/ios-cli" class="btn btn-success">Thử sức Cisco IOS Simulator →</a>') +
      '</div>'
    );

    bindCopyButtons(main);

    main.querySelectorAll('.step-checkbox').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var stepId = cb.getAttribute('data-stepid');
        State.toggleLabStep(lab.id, stepId, lab.steps.length);
        renderLabDetail(main, lab.id);
        syncChrome('lab');
      });
    });

    var doneBtn = main.querySelector('#toggle-lab-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var nowDone = State.toggleLabComplete(lab.id);
        showToast(nowDone ? 'Tuyệt vời! Đã hoàn thành Lab (+150 XP)!' : 'Đã bỏ đánh dấu hoàn thành Lab.');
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
  // View 4: UET-VNU CN8 (QH-2025) 135-Credit Roadmap & Elective Advisor
  // ============================================================================
  function renderUETPage(main) {
    var st = State.get();
    var meta = UETData.meta;
    var plan = st.uetElectivePlan || { foundation: [], core: [], supplementary: [], trackPreset: 'core-infra' };

    var tabsHtml = (
      '<div class="section-header" style="margin-top:0;">' +
        '<div>' +
          '<span class="badge badge-blue">' + escapeHtml(meta.university + ' • ' + meta.cohort) + '</span>' +
          '<h1 style="margin:6px 0 4px;font-size:24px;">🎓 Lộ Trình Ngành ' + escapeHtml(meta.majorName) + ' (' + meta.admissionCode + ') → Network Engineer</h1>' +
        '</div>' +
      '</div>' +
      '<div class="tabs-bar">' +
        '<button class="tab-btn' + (viewState.uetTab === 'overview' ? ' active' : '') + '" data-uettab="overview">1. Chiến lược CN8 &amp; Cấu trúc 135 TC</button>' +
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
        '<div class="analogy-box" style="margin-top:0;">' +
          '<h4>🚀 ' + escapeHtml(UETData.strategySummary.title) + '</h4>' +
          UETData.strategySummary.points.map(function (pt) {
            return '<div style="margin-top:10px;"><strong>' + escapeHtml(pt.heading) + ':</strong> ' + escapeHtml(pt.text) + '</div>';
          }).join('') +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-top:0;">Cấu trúc chính thức Khung Chương trình Đào tạo CN8 (Mã ngành ' + meta.majorCode + ' — ' + meta.totalCredits + ' tín chỉ)</h3>' +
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
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
                  '<code>' + escapeHtml(c.code) + '</code>' +
                  '<strong>' + escapeHtml(c.name) + '</strong>' +
                  '<span class="badge badge-neutral">' + c.credits + ' TC</span>' +
                  '<span class="badge badge-blue">' + escapeHtml(c.type) + '</span>' +
                '</div>' +
                '<div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">' + escapeHtml(c.relevance) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        return (
          '<div class="card" style="margin-bottom:16px;">' +
            '<h3 style="margin:0 0 4px;">' + escapeHtml(sem.name) + '</h3>' +
            '<p style="margin:0 0 10px;color:var(--text-secondary);font-size:14px;"><strong>Trọng tâm kỳ:</strong> ' + escapeHtml(sem.focus) + '</p>' +
            '<div class="key-takeaway" style="margin:0 0 12px;"><strong>🎯 Mục tiêu song hành cùng App:</strong> ' + escapeHtml(sem.appGoal) + '</div>' +
            coursesHtml +
          '</div>'
        );
      }).join('');
    } else {
      // Electives Advisor Tab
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
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
                  '<code>' + escapeHtml(c.code) + '</code>' +
                  '<strong>' + escapeHtml(c.name) + '</strong>' +
                  '<span class="badge badge-neutral">' + c.credits + ' TC • ' + escapeHtml(c.semester) + '</span>' +
                  '<span class="badge ' + starCls + '">' + escapeHtml(c.tag) + '</span>' +
                '</div>' +
                '<div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Tiên quyết: ' + escapeHtml(c.prereq) + '</div>' +
                '<div style="font-size:13.5px;color:var(--text-secondary);margin-top:5px;">' + escapeHtml(c.reason) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        return (
          '<div class="card" style="margin-bottom:18px;">' +
            '<h3 style="margin-top:0;">' + escapeHtml(bucketData.title) + '</h3>' +
            '<div style="display:flex;flex-direction:column;gap:10px;">' + cards + '</div>' +
          '</div>'
        );
      };

      bodyHtml = (
        '<div class="credit-sticky-bar">' +
          '<div style="font-weight:700;">📊 Bộ đếm Tín chỉ Tự chọn đã lập kế hoạch:</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<span class="badge ' + (fCred === 3 ? 'badge-green' : 'badge-amber') + '">Cơ sở ngành (II.1.2): ' + fCred + ' / 3 TC</span>' +
            '<span class="badge ' + (cCred === 30 ? 'badge-green' : (cCred > 30 ? 'badge-red' : 'badge-amber')) + '">Cốt lõi ngành (II.2.2): ' + cCred + ' / 30 TC</span>' +
            '<span class="badge ' + (sCred === 3 ? 'badge-green' : 'badge-amber') + '">Bổ trợ / Liên ngành (III): ' + sCred + ' / 3 TC</span>' +
          '</div>' +
        '</div>' +
        '<div class="section-header" style="margin-top:0;"><h3 class="section-title">Chọn nhanh 1 trong 3 Định hướng Tự chọn Tối ưu</h3></div>' +
        '<div class="grid-3" style="margin-bottom:20px;">' + presetsHtml + '</div>' +
        renderBucket('foundation', UETData.electiveBuckets.foundation) +
        renderBucket('core', UETData.electiveBuckets.core) +
        renderBucket('supplementary', UETData.electiveBuckets.supplementary)
      );
    }

    main.innerHTML = tabsHtml + bodyHtml;

    main.querySelectorAll('[data-uettab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.uetTab = btn.getAttribute('data-uettab');
        renderUETPage(main);
      });
    });

    main.querySelectorAll('[data-jump-uet]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.uetTab = btn.getAttribute('data-jump-uet');
        renderUETPage(main);
      });
    });

    main.querySelectorAll('[data-uet-course]').forEach(function (card) {
      card.addEventListener('click', function () {
        State.toggleUETCourseDone(card.getAttribute('data-uet-course'));
        renderUETPage(main);
      });
    });

    main.querySelectorAll('.apply-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-preset');
        var pr = UETData.presets.find(function (p) { return p.id === pid; });
        if (pr) {
          State.applyElectivePreset(pr);
          showToast('Đã áp dụng lộ trình: ' + pr.name);
          renderUETPage(main);
        }
      });
    });

    main.querySelectorAll('[data-bucket]').forEach(function (card) {
      card.addEventListener('click', function () {
        State.toggleElectiveChoice(card.getAttribute('data-bucket'), card.getAttribute('data-code'));
        renderUETPage(main);
      });
    });
  }

  // ============================================================================
  // View 5: Interactive Tools & CLI Cheat Sheet + Glossary
  // ============================================================================
  function renderToolsPage(main, subtool) {
    var activeTool = subtool || 'subnet';
    var topTabs = (
      '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">🧰 Bộ Công Cụ Thực Hành &amp; Tra Cứu Nhanh</h1></div>' +
      '<div class="tabs-bar">' +
        '<a href="#/tools/subnet" class="tab-btn' + (activeTool === 'subnet' ? ' active' : '') + '">🧮 Subnetting &amp; VLSM</a>' +
        '<a href="#/tools/ios-cli" class="tab-btn' + (activeTool === 'ios-cli' ? ' active' : '') + '">💻 Cisco IOS Simulator</a>' +
        '<a href="#/tools/cheatsheet" class="tab-btn' + (activeTool === 'cheatsheet' ? ' active' : '') + '">📖 Bảng Lệnh &amp; Từ điển A–Z</a>' +
      '</div>' +
      '<div id="tool-mount"></div>'
    );
    main.innerHTML = topTabs;
    var mount = main.querySelector('#tool-mount');

    if (activeTool === 'subnet' && window.NetEng.SubnetTool) {
      window.NetEng.SubnetTool.render(mount);
    } else if (activeTool === 'ios-cli' && window.NetEng.IOSSandbox) {
      window.NetEng.IOSSandbox.render(mount);
    } else {
      renderCheatsheetAndGlossary(mount);
    }
  }

  function renderCheatsheetAndGlossary(mount) {
    var cats = ['Tất cả'];
    Cheatsheet.forEach(function (c) {
      if (cats.indexOf(c.category) === -1) cats.push(c.category);
    });

    var q = (viewState.cheatQuery || '').toLowerCase().trim();
    var filteredCmds = Cheatsheet.filter(function (item) {
      var okCat = viewState.cheatCategory === 'Tất cả' || item.category === viewState.cheatCategory;
      var okQ = !q || item.cmd.toLowerCase().indexOf(q) !== -1 || item.desc.toLowerCase().indexOf(q) !== -1;
      return okCat && okQ;
    });

    var filteredGlossary = Glossary.filter(function (g) {
      return !q || g.term.toLowerCase().indexOf(q) !== -1 || g.def.toLowerCase().indexOf(q) !== -1;
    });

    var cmdRows = filteredCmds.map(function (c) {
      return (
        '<tr>' +
          '<td><code>' + escapeHtml(c.cmd) + '</code><div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">Mode: ' + escapeHtml(c.mode) + '</div></td>' +
          '<td>' + escapeHtml(c.desc) + '</td>' +
          '<td><pre style="margin:0;font-family:var(--font-mono);font-size:12px;white-space:pre-wrap;">' + escapeHtml(c.example) + '</pre></td>' +
          '<td><button class="btn btn-secondary btn-sm cli-copy-btn" data-copy="' + escapeHtml(c.example) + '">Copy</button></td>' +
        '</tr>'
      );
    }).join('');

    var glossaryCards = filteredGlossary.map(function (g) {
      return '<div class="card card-compact"><strong style="color:var(--accent);">' + escapeHtml(g.term) + '</strong><p style="margin:6px 0 0;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(g.def) + '</p></div>';
    }).join('');

    mount.innerHTML = (
      '<div class="card card-compact" style="margin-bottom:16px;">' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">' +
          '<input id="cheat-search-input" class="form-input" style="max-width:360px;" value="' + escapeHtml(viewState.cheatQuery) + '" placeholder="Lọc lệnh Cisco IOS / Linux hoặc thuật ngữ...">' +
        '</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          cats.map(function (c) {
            return '<button class="btn btn-sm ' + (viewState.cheatCategory === c ? 'btn-primary' : 'btn-secondary') + '" data-ccat="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="card" style="margin-bottom:22px;">' +
        '<h3 style="margin-top:0;">Bảng Tra Cứu Lệnh Cisco IOS &amp; Linux (' + filteredCmds.length + ' lệnh)</h3>' +
        '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Câu lệnh</th><th>Công dụng</th><th>Ví dụ thực tế</th><th>Sao chép</th></tr></thead><tbody>' + (cmdRows || '<tr><td colspan="4">Không tìm thấy lệnh phù hợp.</td></tr>') + '</tbody></table></div>' +
      '</div>' +
      '<div class="section-header"><h3 class="section-title">📚 Từ Điển Thuật Ngữ Mạng Cho Người Mới (' + filteredGlossary.length + ' thuật ngữ)</h3></div>' +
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
    mount.querySelectorAll('[data-ccat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.cheatCategory = btn.getAttribute('data-ccat');
        renderCheatsheetAndGlossary(mount);
      });
    });
  }

  // ============================================================================
  // View 6: GitHub & Web Deployment Guide
  // ============================================================================
  function renderDeployPage(main) {
    var gitCmds = [
      { cmd: 'cd "d:\\DELL\\Documents\\Random projects\\uet-neteng-roadmap"', desc: 'Mở Terminal (PowerShell / Git Bash) tại thư mục dự án' },
      { cmd: 'git status', desc: 'Kiểm tra trạng thái kho Git (App đã được init sẵn branch main!)' },
      { cmd: 'git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/uet-neteng-roadmap.git', desc: 'Liên kết với Repository trống bạn vừa tạo trên GitHub.com' },
      { cmd: 'git push -u origin main', desc: 'Đẩy toàn bộ mã nguồn App lên GitHub!' }
    ];

    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="section-title" style="font-size:24px;">🚀 Hướng Dẫn Đẩy Lên GitHub &amp; Deploy Thành Trang Web Miễn Phí</h1></div>' +
      '<div class="analogy-box" style="margin-top:0;">' +
        '<h4>✅ Sẵn sàng 100% — Không cần cài Node.js hay Build phức tạp!</h4>' +
        '<p style="margin:0;">App được thiết kế thuần HTML5/CSS3/JS với đường dẫn tương đối, đã tích hợp sẵn <code>.nojekyll</code>, <code>.github/workflows/deploy.yml</code> (GitHub Actions), <code>vercel.json</code> và <code>netlify.toml</code>. Bạn có thể mở trực tiếp offline trên máy bằng file <code>start-app.bat</code> hoặc đưa lên web miễn phí trong 2 phút!</p>' +
      '</div>' +

      '<div class="card" style="margin-bottom:18px;">' +
        '<h3 style="margin-top:0;">Bước 1: Tạo Repository trên GitHub và Push code lên</h3>' +
        '<ol style="color:var(--text-secondary);">' +
          '<li>Đăng nhập <a href="https://github.com" target="_blank" rel="noopener">github.com</a> → Bấm nút <strong>New repository</strong> → Đặt tên ví dụ <code>uet-neteng-roadmap</code> → Chọn <strong>Public</strong> → Nhấn <strong>Create repository</strong> (KHÔNG tích chọn Add README vì thư mục máy bạn đã có sẵn).</li>' +
          '<li>Mở Terminal trong thư mục dự án và chạy lệnh dưới đây để đẩy code lên:</li>' +
        '</ol>' +
        renderCLIBlock(gitCmds, 'Đẩy dự án lên GitHub') +
      '</div>' +

      '<div class="grid-2">' +
        '<div class="card">' +
          '<span class="badge badge-blue">Cách 1 (Khuyên dùng): GitHub Pages Miễn Phí</span>' +
          '<h3 style="margin:8px 0;">Bật Web chạy tại github.io</h3>' +
          '<ol style="color:var(--text-secondary);padding-left:20px;">' +
            '<li>Trên trang Repository GitHub của bạn, vào tab <strong>Settings</strong> → menu trái chọn <strong>Pages</strong>.</li>' +
            '<li>Ở mục <strong>Build and deployment → Source</strong>, chọn <strong>GitHub Actions</strong> (hoặc chọn <em>Deploy from a branch → main / root</em> đều chạy mượt!).</li>' +
            '<li>Chờ 30 giây, link web chính thức <code>https://&lt;username&gt;.github.io/uet-neteng-roadmap/</code> sẽ hiện lên để bạn học trên điện thoại, máy tính bảng hay chia sẻ cho bạn bè UET!</li>' +
          '</ol>' +
        '</div>' +
        '<div class="card">' +
          '<span class="badge badge-purple">Cách 2: Vercel hoặc Netlify (1 Click)</span>' +
          '<h3 style="margin:8px 0;">Tự động Deploy mỗi khi sửa code</h3>' +
          '<ol style="color:var(--text-secondary);padding-left:20px;">' +
            '<li>Đăng nhập <a href="https://vercel.com" target="_blank" rel="noopener">vercel.com</a> hoặc <a href="https://app.netlify.com" target="_blank" rel="noopener">netlify.com</a> bằng tài khoản GitHub.</li>' +
            '<li>Chọn <strong>Add New Project / Import Git Repository</strong> → Chọn repo <code>uet-neteng-roadmap</code>.</li>' +
            '<li>Giữ nguyên thiết lập mặc định (Framework Preset: Other / Static, không cần Build Command) rồi bấm <strong>Deploy</strong>.</li>' +
            '<li>Lấy tên miền đẹp <code>https://uet-neteng-roadmap.vercel.app</code> ngay lập tức!</li>' +
          '</ol>' +
        '</div>' +
      '</div>'
    );
    bindCopyButtons(main);
  }

  // ============================================================================
  // Global Search, Copy Binding & Backup Modal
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
          return (
            '<div class="search-result-item" data-href="' + r.hash + '">' +
              '<span class="search-result-type">' + escapeHtml(r.type) + '</span>' +
              '<div style="min-width:0;"><div style="font-weight:700;font-size:13.5px;">' + escapeHtml(r.title) + '</div><div style="font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(r.sub) + '</div></div>' +
            '</div>'
          );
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
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-box-wrap')) {
        dropdown.classList.remove('open');
      }
    });
  }

  function setupModalsAndDrawer() {
    var sidebar = document.getElementById('sidebar');
    var backdrop = document.getElementById('sidebar-backdrop');
    var menuToggle = document.getElementById('menu-toggle');

    function closeDrawer() {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    }
    if (menuToggle) {
      menuToggle.addEventListener('click', function () {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('open');
      });
    }
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        State.toggleTheme();
        syncChrome(getCurrentRouteKey());
      });
    }

    var modal = document.getElementById('backup-modal');
    var openBtn = document.getElementById('backup-open-btn');
    var closeBtn = document.getElementById('backup-close-btn');
    if (openBtn) openBtn.addEventListener('click', function () { modal.classList.add('open'); });
    if (closeBtn) closeBtn.addEventListener('click', function () { modal.classList.remove('open'); });
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.classList.remove('open');
      });
    }

    var expBtn = document.getElementById('export-json-btn');
    if (expBtn) {
      expBtn.addEventListener('click', function () {
        State.exportJSON();
        showToast('Đã tải xuống file JSON sao lưu tiến độ!');
      });
    }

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
          } catch (err) {
            showToast('Lỗi: File JSON không đúng định dạng!');
          }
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
          showToast('Đã khôi phục tiến độ thành công!');
          route();
        } catch (err) {
          showToast('Lỗi: Văn bản JSON không hợp lệ!');
        }
      });
    }

    var resetBtn = document.getElementById('reset-all-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ tiến độ học tập, Quiz và ghi chú để bắt đầu lại từ 0?')) {
          State.resetAll();
          modal.classList.remove('open');
          showToast('Đã đặt lại toàn bộ tiến độ.');
          route();
        }
      });
    }
  }

  // ============================================================================
  // Hash Router
  // ============================================================================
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

    if (section === 'dashboard') {
      renderDashboard(main);
    } else if (section === 'lessons') {
      renderLessonsCatalog(main);
    } else if (section === 'lesson') {
      renderLessonDetail(main, param);
    } else if (section === 'labs') {
      renderLabsCatalog(main);
    } else if (section === 'lab') {
      renderLabDetail(main, param);
    } else if (section === 'uet-cn8') {
      renderUETPage(main);
    } else if (section === 'tools') {
      renderToolsPage(main, param || 'subnet');
    } else if (section === 'deploy') {
      renderDeployPage(main);
    } else {
      renderDashboard(main);
    }

    syncChrome(getCurrentRouteKey());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function init() {
    State = window.NetEng.State;
    UETData = window.NetEng.UETData;
    Phases = [].concat(window.NetEng.PhasesPart1 || [], window.NetEng.PhasesPart2 || []);
    AllLessons = [];
    Phases.forEach(function (ph) { AllLessons = AllLessons.concat(ph.lessons || []); });
    AllLabs = [].concat(window.NetEng.LabsPart1 || [], window.NetEng.LabsPart2 || []);
    Cheatsheet = window.NetEng.CLICheatsheet || [];
    Glossary = window.NetEng.Glossary || [];

    State.init();
    State.subscribe(function () {
      syncChrome(getCurrentRouteKey());
    });

    setupGlobalSearch();
    setupModalsAndDrawer();

    if (!location.hash) {
      location.hash = '#/dashboard';
    }
    window.addEventListener('hashchange', route);
    route();
  }

  window.NetEng.App = {
    init: init,
    showToast: showToast,
    escapeHtml: escapeHtml
  };

  document.addEventListener('DOMContentLoaded', init);
})();
