(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  var Auth, CloudConfig, State, UETData, AcademicCatalog, Phases, AllLessons, AllLabs, Cheatsheet, Glossary;
  var SIDEBAR_STORAGE_KEY = 'uet_neteng_sidebar_collapsed';

  var COURSE_MODULES = [
    { phaseId: 'phase-1', ids: ['p1-l1', 'lab-00', 'p1-l2', 'lab-01', 'p1-l3', 'p1-l4'] },
    { phaseId: 'phase-2', ids: ['p2-l1', 'lab-02', 'p2-l2', 'lab-03', 'lab-04', 'p2-l3', 'lab-05', 'p2-l4', 'lab-06'] },
    { phaseId: 'phase-3', ids: ['p3-l1', 'lab-07', 'p3-l2', 'lab-08', 'p3-l3', 'lab-09', 'p3-l4'] },
    { phaseId: 'phase-4', ids: ['p4-l1', 'lab-10', 'p4-l2', 'lab-11', 'p4-l3', 'p4-l4', 'lab-12'] }
  ];

  var viewState = {
    labDifficultyFilter: 'Tất cả',
    labStatusFilter: 'Tất cả',
    uetTab: 'overview',
    cheatCategory: 'Tất cả',
    cheatQuery: '',
    lessonTab: 'theory',
    activeLessonId: '',
    activeTermIdx: 0,
    walkthroughStep: 0,
    labTab: 'setup',
    activeLabId: '',
    expandedHomeModules: { 'phase-1': true },
    expandedSidebarModules: { 'phase-1': true },
    quizSelection: {},
    authTab: 'login',
    authError: '',
    regColor: '#0056d2'
  };

  var ICONS = {
    panel: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    search: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    sun: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>',
    moon: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    save: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    ext: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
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
  // Coursera Ordered Syllabus Helpers (Interleaved Reading + Packet Tracer Labs)
  // ============================================================================
  function resolveSyllabusItem(itemId) {
    if (itemId.indexOf('lab-') === 0) {
      var lab = AllLabs.find(function (l) { return l.id === itemId; });
      if (!lab) return null;
      return {
        kind: 'lab',
        id: lab.id,
        hash: '#/lab/' + lab.id,
        title: lab.title,
        subtitle: lab.subtitle,
        minutes: lab.estimatedMinutes,
        kindLabel: 'Lab Thực hành',
        done: State.isLabComplete(lab.id)
      };
    }
    var lesson = AllLessons.find(function (l) { return l.id === itemId; });
    if (!lesson) return null;
    return {
      kind: 'lesson',
      id: lesson.id,
      hash: '#/lesson/' + lesson.id,
      title: 'Bài ' + lesson.order + ': ' + lesson.title,
      subtitle: lesson.subtitle,
      minutes: lesson.estimatedMinutes,
      kindLabel: 'Bài đọc',
      done: State.isLessonComplete(lesson.id)
    };
  }

  function getOrderedSyllabusItems() {
    var flat = [];
    COURSE_MODULES.forEach(function (mod) {
      mod.ids.forEach(function (id) {
        var resolved = resolveSyllabusItem(id);
        if (resolved) {
          resolved.phaseId = mod.phaseId;
          flat.push(resolved);
        }
      });
    });
    return flat;
  }

  function renderCourseSidebar(activeType, activeId) {
    var nav = document.getElementById('course-syllabus-nav');
    if (!nav) return;

    var html = COURSE_MODULES.map(function (mod, mIdx) {
      var phase = Phases.find(function (p) { return p.id === mod.phaseId; });
      if (!phase) return '';
      var items = mod.ids.map(resolveSyllabusItem).filter(Boolean);
      var hasActive = items.some(function (it) { return it.id === activeId; });
      if (hasActive) viewState.expandedSidebarModules[mod.phaseId] = true;
      var isExp = Boolean(viewState.expandedSidebarModules[mod.phaseId]);
      var doneCount = items.filter(function (it) { return it.done; }).length;

      var itemsHtml = items.map(function (it) {
        var isCur = (it.id === activeId && it.kind === activeType);
        return (
          '<a href="' + it.hash + '" class="syllabus-item' + (isCur ? ' active' : '') + (it.done ? ' done' : '') + '">' +
            '<span class="syllabus-check">' + (it.done ? '✓' : (it.kind === 'lab' ? '🛠' : '📖')) + '</span>' +
            '<div style="min-width:0;flex:1;">' +
              '<div>' + escapeHtml(it.title) + '</div>' +
              '<div class="syllabus-item-meta">' + escapeHtml(it.kindLabel) + ' • ~' + it.minutes + ' phút</div>' +
            '</div>' +
          '</a>'
        );
      }).join('');

      return (
        '<div class="syllabus-module' + (isExp ? ' expanded' : '') + '">' +
          '<button class="syllabus-module-btn" data-smod="' + mod.phaseId + '">' +
            '<div>' +
              '<div>Module ' + (mIdx + 1) + ': ' + escapeHtml(phase.title.replace(/^Module \d+:\s*/i, '')) + '</div>' +
              '<div class="syllabus-module-sub">' + doneCount + '/' + items.length + ' hoàn thành</div>' +
            '</div>' +
            '<span style="font-size:12px;color:var(--text-muted);">' + (isExp ? '▾' : '▸') + '</span>' +
          '</button>' +
          '<div class="syllabus-items">' + itemsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    nav.innerHTML = html +
      '<div class="syllabus-module" style="padding:10px 16px;border-bottom:none;">' +
        '<div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:6px;">Điều hướng nhanh</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          '<a href="#/dashboard" class="badge">Khóa học</a>' +
          '<a href="#/uet-cn8" class="badge">Lộ trình CN8</a>' +
          '<a href="#/tools/subnet" class="badge">Subnet</a>' +
          '<a href="#/tools/ios-cli" class="badge">IOS CLI</a>' +
          '<a href="#/sources" class="badge">Thư viện ĐH</a>' +
        '</div>' +
      '</div>';

    nav.querySelectorAll('[data-smod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-smod');
        viewState.expandedSidebarModules[pid] = !viewState.expandedSidebarModules[pid];
        renderCourseSidebar(activeType, activeId);
      });
    });

    nav.querySelectorAll('.syllabus-item').forEach(function (lnk) {
      lnk.addEventListener('click', function () {
        if (window.innerWidth <= 1080) {
          document.getElementById('sidebar').classList.remove('open');
          document.getElementById('sidebar-backdrop').classList.remove('open');
        }
      });
    });
  }

  // ============================================================================
  // Calm Architectural Vector Topology, Quick Terms & Interactive Walkthroughs
  // ============================================================================
  function renderTopologySVG(diag, title) {
    if (!diag || !Array.isArray(diag.nodes)) return '';
    var w = diag.width || 720;
    var h = diag.height || 220;
    var nodeMap = {};
    var minX = 0, minY = 0, maxX = w, maxY = h;
    diag.nodes.forEach(function (n) {
      nodeMap[n.id] = n;
      minX = Math.min(minX, n.x - 74);
      maxX = Math.max(maxX, n.x + 74);
      minY = Math.min(minY, n.y - 42);
      maxY = Math.max(maxY, n.y + 70);
    });

    var linksSvg = (diag.links || []).map(function (lnk) {
      var a = nodeMap[lnk.from];
      var b = nodeMap[lnk.to];
      if (!a || !b) return '';
      var isTrunk = lnk.style === 'trunk';
      var isDashed = lnk.style === 'dashed';
      var stroke = isTrunk ? 'var(--accent)' : 'var(--border-strong)';
      var strokeW = isTrunk ? 2.6 : 1.7;
      var dash = isDashed ? 'stroke-dasharray="5,5"' : '';
      var mx = (a.x + b.x) / 2;
      var my = (a.y + b.y) / 2;
      var lblWidth = Math.max(66, String(lnk.label || '').length * 6.5 + 18);
      var lbl = lnk.label ? (
        '<rect x="' + (mx - lblWidth / 2) + '" y="' + (my - 10) + '" width="' + lblWidth + '" height="19" rx="6" fill="var(--bg-surface)" stroke="var(--border-color)" stroke-width="1" />' +
        '<text x="' + mx + '" y="' + (my + 3) + '" text-anchor="middle" font-size="10.6" font-weight="600" fill="var(--text-secondary)">' + escapeHtml(lnk.label) + '</text>'
      ) : '';
      return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + stroke + '" stroke-width="' + strokeW + '" ' + dash + ' />' + lbl;
    }).join('');

    var nodesSvg = diag.nodes.map(function (n) {
      var shape = '';
      if (n.type === 'router') {
        shape =
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="21" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2" />' +
          '<path d="M' + (n.x - 9) + ' ' + n.y + 'h18M' + n.x + ' ' + (n.y - 9) + 'v18" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="3" fill="var(--accent)"/>';
      } else if (n.type === 'switch') {
        shape =
          '<rect x="' + (n.x - 23) + '" y="' + (n.y - 15) + '" width="46" height="30" rx="7" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2" />' +
          '<path d="M' + (n.x - 12) + ' ' + (n.y - 5) + 'h22m-3-3l3 3-3 3M' + (n.x + 12) + ' ' + (n.y + 5) + 'h-22m3-3l-3 3 3 3" stroke="var(--accent)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      } else if (n.type === 'server') {
        shape =
          '<rect x="' + (n.x - 17) + '" y="' + (n.y - 19) + '" width="34" height="38" rx="6" fill="var(--bg-surface)" stroke="var(--text-secondary)" stroke-width="1.8" />' +
          '<line x1="' + (n.x - 9) + '" y1="' + (n.y - 9) + '" x2="' + (n.x + 9) + '" y2="' + (n.y - 9) + '" stroke="var(--text-secondary)" stroke-width="1.8"/>' +
          '<line x1="' + (n.x - 9) + '" y1="' + n.y + '" x2="' + (n.x + 9) + '" y2="' + n.y + '" stroke="var(--text-secondary)" stroke-width="1.8"/>' +
          '<circle cx="' + (n.x - 6) + '" cy="' + (n.y + 10) + '" r="2" fill="var(--accent)"/>';
      } else if (n.type === 'cloud') {
        shape =
          '<ellipse cx="' + n.x + '" cy="' + n.y + '" rx="34" ry="20" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8" />' +
          '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text-secondary)">CLOUD</text>';
      } else if (n.type === 'firewall') {
        shape =
          '<rect x="' + (n.x - 19) + '" y="' + (n.y - 17) + '" width="38" height="34" rx="7" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="1.8" />' +
          '<path d="M' + n.x + ' ' + (n.y - 9) + 'l8 3.5v5.5c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9v-5.5z" fill="none" stroke="var(--accent)" stroke-width="1.8"/>';
      } else if (n.type === 'ap') {
        shape =
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="19" fill="var(--bg-surface)" stroke="var(--text-secondary)" stroke-width="1.8" />' +
          '<path d="M' + (n.x - 8) + ' ' + (n.y - 3) + 'a11 11 0 0 1 16 0M' + (n.x - 5) + ' ' + (n.y + 2) + 'a6 6 0 0 1 10 0" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/>' +
          '<circle cx="' + n.x + '" cy="' + (n.y + 8) + '" r="2" fill="var(--accent)"/>';
      } else {
        shape =
          '<rect x="' + (n.x - 19) + '" y="' + (n.y - 15) + '" width="38" height="25" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.8" />' +
          '<rect x="' + (n.x - 14) + '" y="' + (n.y - 10) + '" width="28" height="15" rx="2" fill="var(--bg-subtle)" />' +
          '<path d="M' + (n.x - 8) + ' ' + (n.y + 15) + 'h16" stroke="var(--border-strong)" stroke-width="2.2" stroke-linecap="round"/>';
      }

      return (
        '<g>' +
          shape +
          '<text x="' + n.x + '" y="' + (n.y + 34) + '" text-anchor="middle" font-size="11.8" font-weight="700" fill="var(--text-primary)">' + escapeHtml(n.label) + '</text>' +
          (n.sub ? '<text x="' + n.x + '" y="' + (n.y + 49) + '" text-anchor="middle" font-size="10.4" fill="var(--text-muted)">' + escapeHtml(n.sub) + '</text>' : '') +
        '</g>'
      );
    }).join('');

    var vbW = Math.round(maxX - minX);
    var vbH = Math.round(maxY - minY);

    return (
      '<div class="topology-box">' +
        '<div class="topology-header"><span>' + escapeHtml(title || 'Sơ đồ mạng minh họa') + '</span><span class="badge">Topology</span></div>' +
        '<svg class="topology-svg" viewBox="' + Math.round(minX) + ' ' + Math.round(minY) + ' ' + vbW + ' ' + vbH + '" role="img" aria-label="Sơ đồ mạng">' +
          linksSvg + nodesSvg +
        '</svg>' +
        (diag.caption ? '<div class="topology-caption">' + escapeHtml(diag.caption) + '</div>' : '') +
      '</div>'
    );
  }

  function renderQuickTerms(terms) {
    if (!terms || terms.length === 0) return '';
    var idx = Math.max(0, Math.min(terms.length - 1, viewState.activeTermIdx || 0));
    var chipsHtml = terms.map(function (t, i) {
      return '<button type="button" class="term-chip' + (i === idx ? ' active' : '') + '" data-termidx="' + i + '">' + escapeHtml(t.term) + '</button>';
    }).join('');

    return (
      '<div class="quick-terms-card">' +
        '<div class="quick-terms-title">Giải thích nhanh các từ khóa trong bài (Bấm từng từ để xem):</div>' +
        '<div class="quick-terms-chips">' + chipsHtml + '</div>' +
        '<div class="term-def-panel"><strong>' + escapeHtml(terms[idx].term) + ':</strong> ' + escapeHtml(terms[idx].short) + '</div>' +
      '</div>'
    );
  }

  function renderWalkthrough(wt) {
    if (!wt || !Array.isArray(wt.steps) || wt.steps.length === 0) return '';
    var idx = Math.max(0, Math.min(wt.steps.length - 1, viewState.walkthroughStep || 0));
    var cur = wt.steps[idx];

    var pillsHtml = wt.steps.map(function (st, i) {
      return '<button type="button" class="walkthrough-step-pill' + (i === idx ? ' active' : '') + '" data-wstep="' + i + '">' + escapeHtml(st.label) + '</button>';
    }).join('');

    return (
      '<div class="walkthrough-card">' +
        '<div class="walkthrough-header">' + escapeHtml(wt.title) + '</div>' +
        '<div class="walkthrough-steps-bar">' + pillsHtml + '</div>' +
        '<div class="walkthrough-stage">' +
          '<div style="font-weight:700;font-size:15px;margin-bottom:5px;">' + escapeHtml(cur.label + ': ' + cur.title) + '</div>' +
          '<div style="font-size:14.6px;color:var(--text-secondary);line-height:1.68;">' + escapeHtml(cur.detail) + '</div>' +
          (cur.highlight ? '<div class="walkthrough-highlight">' + escapeHtml(cur.highlight) + '</div>' : '') +
        '</div>' +
        '<div class="walkthrough-controls">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="wt-prev-btn"' + (idx === 0 ? ' disabled style="opacity:0.5;cursor:not-allowed;"' : '') + '>← Bước trước</button>' +
          '<span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">Bước ' + (idx + 1) + ' / ' + wt.steps.length + '</span>' +
          '<button type="button" class="btn btn-primary btn-sm" id="wt-next-btn"' + (idx === wt.steps.length - 1 ? ' disabled style="opacity:0.5;cursor:not-allowed;"' : '') + '>Bước tiếp →</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPacketHeader(ph) {
    if (!ph || !Array.isArray(ph.fields)) return '';
    var fieldsHtml = ph.fields.map(function (f) {
      return (
        '<div class="packet-field">' +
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
      '<blockquote class="academic-quote">' +
        '<div class="academic-quote-header">Nguồn đại học chuẩn hóa: ' + escapeHtml(sq.citation) + '</div>' +
        '<p class="academic-quote-vi">' + escapeHtml(sq.translation) + '</p>' +
        (sq.original ? (
          '<details class="academic-orig-toggle">' +
            '<summary>Xem nguyên văn tiếng Anh (Original Quote)</summary>' +
            '<p class="academic-quote-orig">' + escapeHtml(sq.original) + '</p>' +
          '</details>'
        ) : '') +
      '</blockquote>'
    );
  }

  function renderCLIBlock(commands, label) {
    if (!commands || commands.length === 0) return '';
    var rawToCopy = commands.map(function (c) { return c.cmd; }).join('\n');
    var linesHtml = commands.map(function (c) {
      return (
        '<div class="cli-item">' +
          (c.desc ? '<div class="cli-desc"># ' + escapeHtml(c.desc) + '</div>' : '') +
          '<div class="cli-cmd">' + escapeHtml(c.cmd) + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="cli-block">' +
        '<div class="cli-block-header">' +
          '<span style="font-weight:600;color:#e5e7eb;">' + escapeHtml(label || 'Cisco IOS CLI') + '</span>' +
          '<button class="cli-copy-btn" data-copy="' + escapeHtml(rawToCopy) + '">Sao chép</button>' +
        '</div>' +
        '<div class="cli-lines">' + linesHtml + '</div>' +
      '</div>'
    );
  }

  // ============================================================================
  // Chrome & Top Nav Sync
  // ============================================================================
  function syncChrome(currentRoute) {
    var st = State.get();
    var user = Auth.getCurrentUser();
    var stats = State.getStats(AllLessons.length, AllLabs.length);

    var rTitle = document.getElementById('sidebar-rank-title');
    var pFill = document.getElementById('sidebar-progress-fill');
    var pText = document.getElementById('sidebar-progress-text');
    if (rTitle) rTitle.textContent = stats.rankTitle;
    if (pFill) pFill.style.width = stats.overallPercent + '%';
    if (pText) pText.textContent = stats.overallPercent + '% hoàn thành • ' + stats.xp + ' XP';

    var xpPill = document.getElementById('topbar-xp');
    if (xpPill) xpPill.textContent = stats.xp + ' XP';

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.innerHTML = (st.theme === 'dark' ? ICONS.sun + ' <span>Sáng</span>' : ICONS.moon + ' <span>Tối</span>');
    }
    var backupBtn = document.getElementById('backup-open-btn');
    if (backupBtn) {
      backupBtn.innerHTML = ICONS.save + ' <span class="hide-sm">JSON</span>';
    }

    var avatar = document.getElementById('user-avatar-circle');
    var nameEl = document.getElementById('user-chip-name');
    var dotEl = document.getElementById('user-sync-dot');
    var lblEl = document.getElementById('user-sync-label');
    if (avatar && nameEl && dotEl && lblEl) {
      avatar.style.background = user.avatarColor || '#636e7e';
      avatar.textContent = Auth.getInitials(user.displayName || 'K');
      nameEl.textContent = Auth.isGuest() ? 'Khách' : user.displayName;
      dotEl.className = 'sync-dot';
      if (user.mode === 'supabase') {
        dotEl.classList.add(user.syncStatus || 'synced');
        lblEl.textContent = user.syncStatus === 'syncing' ? 'Đang đồng bộ...' : (user.syncStatus === 'error' ? 'Lỗi Cloud' : 'Đã đồng bộ');
      } else if (user.mode === 'local') {
        dotEl.classList.add('local');
        lblEl.textContent = user.cohort || 'Đã lưu trên máy';
      } else {
        lblEl.textContent = 'Đăng nhập / Lưu';
      }
    }

    document.querySelectorAll('#top-nav .top-nav-link').forEach(function (el) {
      var r = el.getAttribute('data-route');
      var active = false;
      if (r === 'dashboard' && (currentRoute === 'dashboard' || currentRoute === 'lesson' || currentRoute === 'lab' || currentRoute === 'lessons' || currentRoute === 'labs')) active = true;
      else if (r === 'tools' && currentRoute.indexOf('tools') === 0) active = true;
      else if (r === currentRoute) active = true;
      el.classList.toggle('active', active);
    });
  }

  // ============================================================================
  // User Auth & Cloud Sync Modal (Preserved 100%)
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
            '<div style="font-size:12.5px;font-weight:600;color:var(--text-muted);margin-bottom:6px;">Tài khoản đã lưu trên trình duyệt này (bấm để chọn nhanh):</div>' +
            '<div class="account-switcher-list">' +
              localAccounts.map(function (acc) {
                return (
                  '<div class="account-row" data-pick-id="' + escapeHtml(acc.identifier) + '">' +
                    '<span class="user-avatar-circle" style="background:' + escapeHtml(acc.avatarColor) + ';">' + escapeHtml(Auth.getInitials(acc.displayName)) + '</span>' +
                    '<div style="flex:1;"><div style="font-weight:700;font-size:13.5px;">' + escapeHtml(acc.displayName) + '</div><div style="font-size:12px;color:var(--text-muted);">' + escapeHtml(acc.identifier) + ' • ' + escapeHtml(acc.cohort) + '</div></div>' +
                    '<span class="badge">Chọn</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        );
      }

      body = (
        '<div style="font-size:13.2px;color:var(--text-secondary);margin-bottom:12px;">' +
          (isCloud ? 'Đang bật chế độ <strong>Cloud Supabase</strong>: nhập Email và Mật khẩu để đồng bộ xuyên thiết bị.' : 'Đang ở chế độ <strong>Tài khoản trên trình duyệt</strong> (lưu tách biệt theo từng user bằng SHA-256 + Salt). Muốn đồng bộ qua Internet khi deploy web, cấu hình ở tab <em>Cloud Web</em>.') +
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
          '<span class="user-avatar-circle" style="width:40px;height:40px;font-size:14px;background:' + escapeHtml(user.avatarColor) + ';">' + escapeHtml(Auth.getInitials(user.displayName)) + '</span>' +
          '<div style="flex:1;">' +
            '<div style="font-weight:700;font-size:15px;">' + escapeHtml(user.displayName) + '</div>' +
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
            (user.mode === 'supabase' ? '<button type="button" id="cloud-sync-now-btn" class="btn btn-secondary btn-sm">Đồng bộ ngay</button>' : '') +
            '<button type="button" id="cloud-clear-btn" class="btn btn-secondary btn-sm">Xóa cấu hình Cloud</button>' +
          '</div>' +
        '</form>' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong style="font-size:13px;">SQL tạo bảng + Row-Level Security (chạy 1 lần trong Supabase SQL Editor):</strong><button id="copy-sql-btn" class="btn btn-secondary btn-sm">Copy SQL</button></div>' +
          '<pre style="background:var(--terminal-bg);color:var(--terminal-text);padding:12px;border-radius:8px;font-size:11.8px;overflow-x:auto;margin:0;border:1px solid var(--terminal-border);"><code>' + escapeHtml(CloudConfig.SUPABASE_SETUP_SQL) + '</code></pre>' +
        '</div>'
      );
    }

    container.innerHTML = tabButtons + errHtml + body;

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
        showToast(ok ? 'Đã đồng bộ lên Cloud thành công!' : 'Đồng bộ Cloud thất bại — kiểm tra mạng hoặc bảng SQL.');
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
  // View 1: Coursera Course Home (#/dashboard)
  // ============================================================================
  function renderDashboard(main) {
    var st = State.get();
    var user = Auth.getCurrentUser();
    var isGuest = Auth.isGuest();
    var stats = State.getStats(AllLessons.length, AllLabs.length);
    var ordered = getOrderedSyllabusItems();
    var nextItem = ordered.find(function (it) { return !it.done; }) || ordered[0];

    var resumeHref = st.lastActiveItem
      ? (st.lastActiveItem.type === 'lab' ? '#/lab/' + st.lastActiveItem.id : '#/lesson/' + st.lastActiveItem.id)
      : nextItem.hash;
    var resumeLabel = st.lastActiveItem ? ('Học tiếp: ' + st.lastActiveItem.title) : ('Bắt đầu ngay: ' + nextItem.title);

    var guestPromptHtml = isGuest ? (
      '<div class="guest-banner">' +
        '<div>' +
          '<strong style="font-size:14px;">Chế độ Khách:</strong>' +
          '<span style="font-size:13.5px;color:var(--text-secondary);margin-left:6px;">Tạo tài khoản miễn phí để lưu riêng tiến trình và đồng bộ Web Cloud khi cần.</span>' +
        '</div>' +
        '<button id="dash-open-register" class="btn btn-secondary btn-sm">Tạo tài khoản / Đăng nhập</button>' +
      '</div>'
    ) : '';

    var modulesHtml = COURSE_MODULES.map(function (mod, mIdx) {
      var ph = Phases.find(function (p) { return p.id === mod.phaseId; });
      if (!ph) return '';
      var items = mod.ids.map(resolveSyllabusItem).filter(Boolean);
      var doneCount = items.filter(function (it) { return it.done; }).length;
      var totalMins = items.reduce(function (acc, it) { return acc + (it.minutes || 20); }, 0);
      var pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;
      var isOpen = Boolean(viewState.expandedHomeModules[mod.phaseId]);

      var rowsHtml = items.map(function (it) {
        return (
          '<a href="' + it.hash + '" class="home-syllabus-row">' +
            '<span class="syllabus-check" style="' + (it.done ? 'background:var(--success);border-color:var(--success);color:#fff;' : '') + '">' + (it.done ? '✓' : (it.kind === 'lab' ? '🛠' : '📖')) + '</span>' +
            '<span class="home-row-kind' + (it.kind === 'lab' ? ' lab' : '') + '">' + escapeHtml(it.kindLabel) + '</span>' +
            '<div style="flex:1;min-width:0;">' +
              '<div style="font-weight:600;font-size:14.2px;color:var(--text-primary);">' + escapeHtml(it.title) + '</div>' +
              '<div style="font-size:12.6px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(it.subtitle) + '</div>' +
            '</div>' +
            '<span style="font-size:12px;color:var(--text-muted);white-space:nowrap;">~' + it.minutes + ' phút</span>' +
          '</a>'
        );
      }).join('');

      return (
        '<div class="module-accordion' + (isOpen ? ' open' : '') + '">' +
          '<button type="button" class="module-acc-header" data-hmod="' + mod.phaseId + '">' +
            '<div style="flex:1;">' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">' +
                '<span class="badge badge-blue">Module ' + (mIdx + 1) + '</span>' +
                '<span style="font-size:12.2px;color:var(--text-muted);">' + doneCount + '/' + items.length + ' mục (' + pct + '%) • ~' + Math.round(totalMins / 60 * 10) / 10 + ' giờ</span>' +
              '</div>' +
              '<h3 style="margin:0 0 4px;font-size:17px;">' + escapeHtml(ph.title.replace(/^Module \d+:\s*/i, '')) + '</h3>' +
              '<p style="margin:0;font-size:13.6px;color:var(--text-secondary);">' + escapeHtml(ph.description) + '</p>' +
            '</div>' +
            '<span style="font-size:14px;color:var(--text-muted);padding-top:4px;">' + (isOpen ? 'Thu gọn ▴' : 'Xem chi tiết ▾') + '</span>' +
          '</button>' +
          '<div class="module-acc-body">' + rowsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<section class="coursera-hero">' +
        '<div>' +
          '<div class="uni-strip">' +
            '<span class="uni-pill">UC Berkeley CS168</span>' +
            '<span class="uni-pill">Stanford CS144</span>' +
            '<span class="uni-pill">MIT 6.033</span>' +
            '<span class="uni-pill">UMass Kurose-Ross</span>' +
            '<span class="uni-pill">UET-VNU CN8 QH-2025</span>' +
          '</div>' +
          '<h1>Khóa học Network Engineer Từ Con Số 0 đến Thực Chiến</h1>' +
          '<p>' + (isGuest ? 'Chào bạn mới! Toàn bộ kiến thức viết lại thật dễ hiểu kèm mô phỏng từng bước, trích dẫn giáo trình Đại học Mỹ & 13 bài Lab Cisco Packet Tracer.' : 'Chào mừng trở lại, ' + escapeHtml(user.displayName) + ' (' + escapeHtml(user.cohort) + '). Hãy tiếp tục hành trình chinh phục Network Engineer!') + '</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<a href="' + escapeHtml(resumeHref) + '" class="btn btn-primary">' + escapeHtml(resumeLabel) + ' →</a>' +
            '<a href="#/lab/lab-00" class="btn btn-secondary">Cài đặt Packet Tracer (Lab 0)</a>' +
          '</div>' +
        '</div>' +
        '<div class="course-progress-card">' +
          '<div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Tiến độ khóa học</div>' +
          '<div style="font-size:28px;font-weight:800;color:var(--accent);margin:4px 0 2px;">' + stats.overallPercent + '%</div>' +
          '<div style="font-size:12.8px;color:var(--text-secondary);margin-bottom:10px;">' + escapeHtml(stats.rankTitle) + ' • <strong>' + stats.xp + ' XP</strong></div>' +
          '<div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill green" style="width:' + stats.overallPercent + '%;"></div></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);">' +
            '<span>Bài đọc: ' + stats.lessonsDone + '/' + stats.totalLessons + '</span>' +
            '<span>Lab PT: ' + stats.labsDone + '/' + stats.totalLabs + '</span>' +
            '<span>Quiz: ' + stats.quizzesPassed + '/' + stats.totalLessons + '</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      guestPromptHtml +

      '<div class="section-header" style="margin-top:8px;">' +
        '<div>' +
          '<h2 class="section-title">Đề cương Khóa học (4 Module • 16 Bài đọc + 13 Lab thực hành)</h2>' +
          '<div style="font-size:13.2px;color:var(--text-muted);">Học xen kẽ lý thuyết và thực hành Cisco Packet Tracer theo đúng trình tự từ dễ đến khó</div>' +
        '</div>' +
        '<button type="button" id="toggle-all-mods-btn" class="btn btn-secondary btn-sm">Mở tất cả Module</button>' +
      '</div>' +

      modulesHtml +

      '<div class="section-header"><h2 class="section-title">Công cụ hỗ trợ học tập &amp; Định hướng Đại học</h2></div>' +
      '<div class="grid-2">' +
        '<a href="#/uet-cn8" class="card card-compact" style="text-decoration:none;color:inherit;">' +
          '<span class="badge badge-blue">UET-VNU QH-2025</span>' +
          '<h3 style="margin:8px 0 4px;font-size:16px;">Lộ trình CN8 (135 TC) &amp; Chọn 36 TC Tự chọn</h3>' +
          '<p style="margin:0;font-size:13.4px;color:var(--text-secondary);">Bảng kế hoạch 8 học kỳ từ HK1–HK8 và Bộ tư vấn chọn môn tự chọn CN8 phù hợp làm Kỹ sư Mạng / Cloud.</p>' +
        '</a>' +
        '<a href="#/tools/subnet" class="card card-compact" style="text-decoration:none;color:inherit;">' +
          '<span class="badge">Tương tác trực quan</span>' +
          '<h3 style="margin:8px 0 4px;font-size:16px;">Máy tính Subnetting 32-bit, VLSM &amp; Cisco IOS Lab</h3>' +
          '<p style="margin:0;font-size:13.4px;color:var(--text-secondary);">Tự động tính bước nhảy IPv4, chia VLSM nhiều phòng ban và luyện gõ lệnh Cisco IOS ngay trên trình duyệt.</p>' +
        '</a>' +
      '</div>'
    );

    var openRegBtn = main.querySelector('#dash-open-register');
    if (openRegBtn) {
      openRegBtn.addEventListener('click', function () { openAuthModal('register'); });
    }

    main.querySelectorAll('[data-hmod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var keepY = window.scrollY;
        var pid = btn.getAttribute('data-hmod');
        viewState.expandedHomeModules[pid] = !viewState.expandedHomeModules[pid];
        renderDashboard(main);
        window.scrollTo(0, keepY);
      });
    });

    var toggleAllBtn = main.querySelector('#toggle-all-mods-btn');
    if (toggleAllBtn) {
      var allOpen = COURSE_MODULES.every(function (m) { return viewState.expandedHomeModules[m.phaseId]; });
      toggleAllBtn.textContent = allOpen ? 'Thu gọn bớt' : 'Mở tất cả Module';
      toggleAllBtn.addEventListener('click', function () {
        var keepY = window.scrollY;
        var targetState = !allOpen;
        COURSE_MODULES.forEach(function (m) { viewState.expandedHomeModules[m.phaseId] = targetState; });
        renderDashboard(main);
        window.scrollTo(0, keepY);
      });
    }
  }

  // ============================================================================
  // View 2: Coursera Course Player — Lesson Reading View (#/lesson/:id)
  // ============================================================================
  function renderLessonsCatalog(main) {
    renderDashboard(main);
  }

  function renderLessonDetail(main, lessonId) {
    var idx = AllLessons.findIndex(function (l) { return l.id === lessonId; });
    if (idx === -1) {
      main.innerHTML = '<div class="doc-container"><div class="card"><h2>Không tìm thấy bài học</h2><a href="#/dashboard" class="btn btn-primary">Về trang Khóa học</a></div></div>';
      return;
    }

    if (viewState.activeLessonId !== lessonId) {
      viewState.activeLessonId = lessonId;
      viewState.lessonTab = 'theory';
      viewState.activeTermIdx = 0;
      viewState.walkthroughStep = 0;
    }

    var lesson = AllLessons[idx];
    var phase = Phases.find(function (p) { return p.id === lesson.phaseId; });
    var isDone = State.isLessonComplete(lesson.id);
    var savedQuiz = State.get().quizScores[lesson.id];

    var ordered = getOrderedSyllabusItems();
    var sylIdx = ordered.findIndex(function (it) { return it.kind === 'lesson' && it.id === lesson.id; });
    var prevItem = sylIdx > 0 ? ordered[sylIdx - 1] : null;
    var nextItem = (sylIdx !== -1 && sylIdx < ordered.length - 1) ? ordered[sylIdx + 1] : null;

    if (!State.get().lastActiveItem || State.get().lastActiveItem.id !== lesson.id) {
      State.setLastActive('lesson', lesson.id, 'Bài ' + lesson.order + ': ' + lesson.title);
    }

    renderCourseSidebar('lesson', lesson.id);

    var tabContentHtml = '';

    if (viewState.lessonTab === 'theory') {
      var objectivesHtml = (lesson.objectives && lesson.objectives.length > 0) ? (
        '<div class="objectives-box">' +
          '<h4>Sau bài học này bạn sẽ nắm được:</h4>' +
          '<ul>' + lesson.objectives.map(function (o) { return '<li>' + escapeHtml(o) + '</li>'; }).join('') + '</ul>' +
        '</div>'
      ) : '';

      var analogyHtml = lesson.analogy ? (
        '<div class="analogy-box">' +
          '<h4>' + escapeHtml(lesson.analogy.title) + '</h4>' +
          '<p style="margin:0;color:var(--text-secondary);line-height:1.72;">' + lesson.analogy.text + '</p>' +
        '</div>'
      ) : '';

      var sectionsHtml = lesson.sections.map(function (sec, sIdx) {
        var sid = sec.id || ('sec-' + (sIdx + 1));
        return (
          '<section id="' + sid + '" class="lesson-section prose-content">' +
            '<h3>' + escapeHtml(sec.heading) + '</h3>' +
            sec.html +
            renderAcademicQuote(sec.sourceQuote) +
            (sec.keyTakeaway ? '<div class="key-takeaway"><strong>Tóm tắt 1 câu:</strong> ' + escapeHtml(sec.keyTakeaway) + '</div>' : '') +
          '</section>'
        );
      }).join('');

      tabContentHtml = (
        objectivesHtml +
        renderQuickTerms(lesson.quickTerms) +
        analogyHtml +
        renderWalkthrough(lesson.walkthrough) +
        sectionsHtml +
        '<div class="tab-continue-row">' +
          '<button class="btn btn-secondary" data-jump-ltab="visual">Xem tiếp: Sơ đồ mạng &amp; Cấu trúc Gói tin →</button>' +
        '</div>'
      );
    } else if (viewState.lessonTab === 'visual') {
      var sourcesLinks = (lesson.academicSources || []).map(function (src) {
        return '<a href="' + escapeHtml(src.url) + '" target="_blank" rel="noopener noreferrer" class="source-link-row"><span>' + escapeHtml(src.label) + '</span>' + ICONS.ext + '</a>';
      }).join('');

      tabContentHtml = (
        renderTopologySVG(lesson.diagram, 'Sơ đồ minh họa Bài ' + lesson.order) +
        renderPacketHeader(lesson.packetHeader) +
        (sourcesLinks ? '<div style="margin-top:24px;"><h3 style="margin:0 0 10px;font-size:17px;">Tài liệu Đại học Mở &amp; Chuẩn RFC tham chiếu</h3>' + sourcesLinks + '</div>' : '') +
        '<div class="tab-continue-row">' +
          '<button class="btn btn-secondary" data-jump-ltab="practice">Xem tiếp: Lệnh mẫu &amp; Lỗi hay gặp →</button>' +
        '</div>'
      );
    } else if (viewState.lessonTab === 'practice') {
      var linkedLabsHtml = (lesson.linkedLabIds || []).map(function (lid) {
        var lab = AllLabs.find(function (x) { return x.id === lid; });
        if (!lab) return '';
        var lDone = State.isLabComplete(lab.id);
        return (
          '<a href="#/lab/' + lab.id + '" class="lab-card ' + (lDone ? 'completed' : '') + '" style="text-decoration:none;color:inherit;">' +
            '<div class="lesson-num">' + (lDone ? '✓' : ('L' + lab.order)) + '</div>' +
            '<div style="flex:1;"><div style="font-weight:600;color:var(--text-primary);">' + escapeHtml(lab.title) + '</div><div style="font-size:13px;color:var(--text-secondary);">' + escapeHtml(lab.subtitle) + '</div></div>' +
            '<span class="btn btn-secondary btn-sm">Mở Lab →</span>' +
          '</a>'
        );
      }).join('');

      tabContentHtml = (
        (lesson.cliPreview && lesson.cliPreview.length > 0
          ? '<h3 style="margin:0 0 8px;font-size:18px;">Câu lệnh thực hành liên quan</h3>' + renderCLIBlock(lesson.cliPreview, 'Lệnh minh họa Bài ' + lesson.order)
          : '<p style="color:var(--text-muted);">Bài học này tập trung vào tư duy nền tảng và thực hành qua bài Lab đi kèm.</p>') +
        '<div class="mistakes-box">' +
          '<h4>Lỗi người mới hay mắc phải (Tránh để đỡ mất thời gian!)</h4>' +
          '<ul>' + lesson.commonMistakes.map(function (m) { return '<li>' + escapeHtml(m) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        (linkedLabsHtml ? '<div style="margin-top:22px;"><h3 style="margin:0 0 10px;font-size:18px;">Thực hành ngay trên Cisco Packet Tracer</h3><div style="display:flex;flex-direction:column;gap:10px;">' + linkedLabsHtml + '</div></div>' : '') +
        '<div class="tab-continue-row">' +
          '<button class="btn btn-secondary" data-jump-ltab="quiz">Tiếp theo: Làm Quiz kiểm tra →</button>' +
        '</div>'
      );
    } else {
      var quizState = viewState.quizSelection[lesson.id] || { answers: {}, submitted: false };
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
          ? '<div class="quiz-explanation"><strong>' + (chosen === q.correctIndex ? 'Chính xác!' : 'Chưa đúng.') + '</strong> ' + escapeHtml(q.explanation) + '</div>'
          : '';

        return '<div class="quiz-question"><div style="font-weight:600;margin-bottom:8px;">Câu ' + (qIdx + 1) + ': ' + escapeHtml(q.question) + '</div>' + optsHtml + explHtml + '</div>';
      }).join('');

      tabContentHtml = (
        '<div class="quiz-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
            '<h3 style="margin:0;font-size:18px;">Kiểm tra nhanh kiến thức Bài ' + lesson.order + '</h3>' +
            (savedQuiz ? '<span class="badge badge-green">Điểm cao nhất: ' + savedQuiz.bestScore + '/' + savedQuiz.total + '</span>' : '') +
          '</div>' +
          quizHtml +
          '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;">' +
            '<button id="submit-quiz-btn" class="btn btn-primary">Chấm điểm Quiz</button>' +
            (quizState.submitted ? '<button id="retry-quiz-btn" class="btn btn-secondary">Làm lại Quiz</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="card card-compact">' +
          '<h4 style="margin:0 0 8px;font-size:15px;">Ghi chú cá nhân (Tự động lưu theo tài khoản)</h4>' +
          '<textarea id="lesson-note-input" class="notes-textarea" placeholder="Ghi lại ý chính bạn vừa hiểu để ôn tập...">' + escapeHtml(State.getNote(lesson.id)) + '</textarea>' +
        '</div>'
      );
    }

    main.innerHTML = (
      '<div class="doc-container">' +
        '<div class="breadcrumb"><a href="#/dashboard">Khóa học</a> / <span>' + escapeHtml(phase ? phase.title.split(':')[0] : '') + '</span> / <span>Bài ' + lesson.order + '</span></div>' +
        '<header class="doc-header">' +
          '<div class="doc-meta-top">' +
            '<span style="font-size:13px;color:var(--text-muted);font-weight:500;">Bài đọc ' + lesson.order + ' / ' + AllLessons.length + ' • ~' + lesson.estimatedMinutes + ' phút đọc</span>' +
            '<button id="toggle-lesson-done-btn" class="btn btn-sm ' + (isDone ? 'btn-success' : 'btn-secondary') + '">' +
              (isDone ? '✓ Đã hoàn thành (+100 XP)' : 'Đánh dấu đã học') +
            '</button>' +
          '</div>' +
          '<h1 class="doc-title">' + escapeHtml(lesson.title) + '</h1>' +
          '<p class="doc-subtitle">' + escapeHtml(lesson.subtitle) + '</p>' +
          '<div class="doc-uet-link">Tham chiếu: ' + escapeHtml(lesson.uetLink) + '</div>' +
        '</header>' +

        '<div class="tabs-bar">' +
          '<button class="tab-btn' + (viewState.lessonTab === 'theory' ? ' active' : '') + '" data-ltab="theory">1. Bài học dễ hiểu</button>' +
          '<button class="tab-btn' + (viewState.lessonTab === 'visual' ? ' active' : '') + '" data-ltab="visual">2. Sơ đồ &amp; Gói tin</button>' +
          '<button class="tab-btn' + (viewState.lessonTab === 'practice' ? ' active' : '') + '" data-ltab="practice">3. Lệnh mẫu &amp; Lỗi hay gặp</button>' +
          '<button class="tab-btn' + (viewState.lessonTab === 'quiz' ? ' active' : '') + '" data-ltab="quiz">4. Quiz &amp; Ghi chú' + (savedQuiz ? ' (' + savedQuiz.bestScore + '/' + savedQuiz.total + ')' : '') + '</button>' +
        '</div>' +

        tabContentHtml +

        '<div class="player-action-bar">' +
          (prevItem ? '<a href="' + prevItem.hash + '" class="btn btn-secondary">← Mục trước</a>' : '<span></span>') +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
            (nextItem
              ? '<button type="button" id="next-syllabus-btn" class="btn btn-primary">' + (isDone ? 'Sang mục tiếp theo: ' : 'Hoàn thành &amp; Tiếp tục: ') + escapeHtml(nextItem.title) + ' →</button>'
              : '<a href="#/dashboard" class="btn btn-primary">Hoàn thành khóa học! Về trang Khóa học →</a>') +
          '</div>' +
        '</div>' +
      '</div>'
    );

    bindCopyButtons(main);

    main.querySelectorAll('[data-termidx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var keepY = window.scrollY;
        viewState.activeTermIdx = Number(btn.getAttribute('data-termidx'));
        renderLessonDetail(main, lesson.id);
        window.scrollTo(0, keepY);
      });
    });

    main.querySelectorAll('[data-wstep]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var keepY = window.scrollY;
        viewState.walkthroughStep = Number(btn.getAttribute('data-wstep'));
        renderLessonDetail(main, lesson.id);
        window.scrollTo(0, keepY);
      });
    });

    var wtPrev = main.querySelector('#wt-prev-btn');
    if (wtPrev) {
      wtPrev.addEventListener('click', function () {
        var keepY = window.scrollY;
        viewState.walkthroughStep = Math.max(0, viewState.walkthroughStep - 1);
        renderLessonDetail(main, lesson.id);
        window.scrollTo(0, keepY);
      });
    }

    var wtNext = main.querySelector('#wt-next-btn');
    if (wtNext && lesson.walkthrough) {
      wtNext.addEventListener('click', function () {
        var keepY = window.scrollY;
        viewState.walkthroughStep = Math.min(lesson.walkthrough.steps.length - 1, viewState.walkthroughStep + 1);
        renderLessonDetail(main, lesson.id);
        window.scrollTo(0, keepY);
      });
    }

    main.querySelectorAll('[data-ltab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.lessonTab = btn.getAttribute('data-ltab');
        renderLessonDetail(main, lesson.id);
      });
    });

    main.querySelectorAll('[data-jump-ltab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.lessonTab = btn.getAttribute('data-jump-ltab');
        renderLessonDetail(main, lesson.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    var doneBtn = main.querySelector('#toggle-lesson-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var keepY = window.scrollY;
        var nowDone = State.toggleLessonComplete(lesson.id);
        showToast(nowDone ? 'Đã hoàn thành bài học (+100 XP)!' : 'Đã bỏ đánh dấu.');
        renderLessonDetail(main, lesson.id);
        syncChrome('lesson');
        window.scrollTo(0, keepY);
      });
    }

    var nextSylBtn = main.querySelector('#next-syllabus-btn');
    if (nextSylBtn && nextItem) {
      nextSylBtn.addEventListener('click', function () {
        if (!State.isLessonComplete(lesson.id)) {
          State.toggleLessonComplete(lesson.id);
          showToast('Đã hoàn thành bài học (+100 XP)!');
        }
        location.hash = nextItem.hash;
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
        var keepY = window.scrollY;
        var cur = viewState.quizSelection[lesson.id] || { answers: {}, submitted: false };
        var score = 0;
        lesson.quiz.forEach(function (q, i) { if (cur.answers[i] === q.correctIndex) score++; });
        cur.submitted = true;
        viewState.quizSelection[lesson.id] = cur;
        State.saveQuizScore(lesson.id, score, lesson.quiz.length);
        showToast('Kết quả Quiz: ' + score + '/' + lesson.quiz.length + ' câu đúng!');
        renderLessonDetail(main, lesson.id);
        syncChrome('lesson');
        window.scrollTo(0, keepY);
      });
    }

    var retryBtn = main.querySelector('#retry-quiz-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        var keepY = window.scrollY;
        viewState.quizSelection[lesson.id] = { answers: {}, submitted: false };
        renderLessonDetail(main, lesson.id);
        window.scrollTo(0, keepY);
      });
    }

    var noteEl = main.querySelector('#lesson-note-input');
    if (noteEl) {
      noteEl.addEventListener('input', function () { State.saveNote(lesson.id, noteEl.value); });
    }
  }

  // ============================================================================
  // View 3: Coursera Course Player — Packet Tracer Lab View (#/lab/:id)
  // ============================================================================
  function renderLabsCatalog(main) {
    renderDashboard(main);
  }

  function renderLabDetail(main, labId) {
    var idx = AllLabs.findIndex(function (l) { return l.id === labId; });
    if (idx === -1) {
      main.innerHTML = '<div class="doc-container"><div class="card"><h2>Không tìm thấy bài Lab</h2><a href="#/dashboard" class="btn btn-primary">Về trang Khóa học</a></div></div>';
      return;
    }

    var lab = AllLabs[idx];
    var isDone = State.isLabComplete(lab.id);
    var checkedSteps = State.getLabCheckedSteps(lab.id);
    var checkedCount = Object.keys(checkedSteps).length;
    var pct = lab.steps.length > 0 ? Math.round((checkedCount / lab.steps.length) * 100) : 0;

    if (viewState.activeLabId !== labId) {
      viewState.activeLabId = labId;
      viewState.labTab = (checkedCount > 0 && checkedCount < lab.steps.length) ? 'steps' : 'setup';
    }

    var ordered = getOrderedSyllabusItems();
    var sylIdx = ordered.findIndex(function (it) { return it.kind === 'lab' && it.id === lab.id; });
    var prevItem = sylIdx > 0 ? ordered[sylIdx - 1] : null;
    var nextItem = (sylIdx !== -1 && sylIdx < ordered.length - 1) ? ordered[sylIdx + 1] : null;

    if (!State.get().lastActiveItem || State.get().lastActiveItem.id !== lab.id) {
      State.setLastActive('lab', lab.id, lab.title);
    }

    renderCourseSidebar('lab', lab.id);

    var devicesRows = lab.devices.map(function (d) { return '<tr><td><strong>' + escapeHtml(d.model) + '</strong></td><td>' + d.qty + '</td><td>' + escapeHtml(d.note) + '</td></tr>'; }).join('');
    var cablingRows = lab.cabling.map(function (c) { return '<tr><td><code>' + escapeHtml(c.from) + '</code></td><td><code>' + escapeHtml(c.to) + '</code></td><td>' + escapeHtml(c.cableType) + '</td></tr>'; }).join('');
    var ipRows = lab.ipTable.map(function (row) { return '<tr><td><strong>' + escapeHtml(row.device) + '</strong></td><td><code>' + escapeHtml(row.iface) + '</code></td><td><code>' + escapeHtml(row.ip) + '</code></td><td><code>' + escapeHtml(row.mask) + '</code></td><td><code>' + escapeHtml(row.gateway) + '</code></td></tr>'; }).join('');

    var tabContentHtml = '';

    if (viewState.labTab === 'setup') {
      tabContentHtml = (
        renderTopologySVG(lab.topology, 'Sơ đồ đấu nối trong Packet Tracer (Lab ' + lab.order + ')') +
        '<div class="objectives-box">' +
          '<h4>Mục tiêu thực hành</h4>' +
          '<ul>' + lab.objectives.map(function (o) { return '<li>' + escapeHtml(o) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="card card-compact" style="margin-bottom:14px;"><h4 style="margin:0 0 8px;">Thiết bị cần lấy trong Packet Tracer</h4><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Model</th><th>SL</th><th>Ghi chú</th></tr></thead><tbody>' + devicesRows + '</tbody></table></div></div>' +
        '<div class="card card-compact" style="margin-bottom:14px;"><h4 style="margin:0 0 8px;">Bảng Đi Dây (Cabling)</h4><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Đầu A</th><th>Đầu B</th><th>Loại cáp</th></tr></thead><tbody>' + cablingRows + '</tbody></table></div></div>' +
        '<div class="card card-compact"><h4 style="margin:0 0 8px;">Bảng Quy Hoạch Địa Chỉ IP</h4><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Thiết bị</th><th>Cổng</th><th>IP</th><th>Mask</th><th>Gateway</th></tr></thead><tbody>' + ipRows + '</tbody></table></div></div>' +
        '<div class="tab-continue-row">' +
          '<button class="btn btn-secondary" data-jump-labtab="steps">Bắt đầu làm từng bước (' + checkedCount + '/' + lab.steps.length + ') →</button>' +
        '</div>'
      );
    } else if (viewState.labTab === 'steps') {
      var stepsHtml = lab.steps.map(function (step) {
        var stepChecked = Boolean(checkedSteps[step.id]);
        return (
          '<div id="' + step.id + '" class="lab-step-card ' + (stepChecked ? 'step-done' : '') + '">' +
            '<div class="step-header-row">' +
              '<input type="checkbox" class="step-checkbox" data-stepid="' + step.id + '"' + (stepChecked ? ' checked' : '') + '>' +
              '<div style="flex:1;min-width:0;">' +
                '<h4 style="margin:0 0 6px;font-size:15.8px;">' + escapeHtml(step.title) + '</h4>' +
                '<p style="margin:0 0 10px;color:var(--text-secondary);">' + escapeHtml(step.instructions) + '</p>' +
                renderCLIBlock(step.commands, 'Lệnh cấu hình') +
                (step.tip ? '<div class="beginner-bridge" style="margin-bottom:0;margin-top:10px;"><strong>Mẹo:</strong> ' + escapeHtml(step.tip) + '</div>' : '') +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      tabContentHtml = (
        '<details class="quick-ref-drawer">' +
          '<summary>Xem nhanh Bảng Quy hoạch IP &amp; Bảng Đi dây (mở ngay khi chia đôi màn hình với Packet Tracer)</summary>' +
          '<div style="margin-top:12px;">' +
            '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Thiết bị</th><th>Cổng</th><th>IP</th><th>Mask</th><th>Gateway</th></tr></thead><tbody>' + ipRows + '</tbody></table></div>' +
            '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Đầu A</th><th>Đầu B</th><th>Loại cáp</th></tr></thead><tbody>' + cablingRows + '</tbody></table></div>' +
          '</div>' +
        '</details>' +
        stepsHtml +
        '<div class="tab-continue-row">' +
          '<button class="btn btn-secondary" data-jump-labtab="verify">Tiếp theo: Nghiệm thu &amp; Sửa lỗi →</button>' +
        '</div>'
      );
    } else {
      tabContentHtml = (
        '<div class="key-takeaway" style="margin-top:0;">' +
          '<h4 style="margin:0 0 8px;">Tiêu chí nghiệm thu bài Lab</h4>' +
          '<ul style="margin:0;padding-left:20px;color:var(--text-secondary);">' + lab.verification.map(function (v) { return '<li>' + escapeHtml(v) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="mistakes-box">' +
          '<h4>Gặp lỗi trong Packet Tracer? Cách sửa nhanh</h4>' +
          lab.troubleshooting.map(function (t) {
            return '<div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--border-color);color:var(--text-secondary);"><strong>Triệu chứng:</strong> ' + escapeHtml(t.symptom) + '<br><strong>Nguyên nhân:</strong> ' + escapeHtml(t.cause) + '<br><strong>Cách sửa:</strong> ' + escapeHtml(t.fix) + '</div>';
          }).join('') +
        '</div>' +
        '<div class="card card-compact">' +
          '<h4 style="margin:0 0 8px;font-size:15px;">Nhật ký thực hành Lab (Tự động lưu theo tài khoản)</h4>' +
          '<textarea id="lab-note-input" class="notes-textarea" placeholder="Ghi lại lỗi đã gặp hoặc kết quả kiểm tra khi chạy file .pkt...">' + escapeHtml(State.getNote(lab.id)) + '</textarea>' +
        '</div>'
      );
    }

    main.innerHTML = (
      '<div class="doc-container">' +
        '<div class="breadcrumb"><a href="#/dashboard">Khóa học</a> / <span>Thực hành Cisco Packet Tracer</span> / <span>Lab ' + lab.order + '</span></div>' +
        '<header class="doc-header">' +
          '<div class="doc-meta-top">' +
            '<span style="font-size:13px;color:var(--text-muted);font-weight:500;">' + escapeHtml(lab.difficulty) + ' • ~' + lab.estimatedMinutes + ' phút • ' + checkedCount + '/' + lab.steps.length + ' bước (' + pct + '%)</span>' +
            '<button id="toggle-lab-done-btn" class="btn btn-sm ' + (isDone ? 'btn-success' : 'btn-secondary') + '">' +
              (isDone ? '✓ Đã hoàn thành (+150 XP)' : 'Đánh dấu đã xong Lab') +
            '</button>' +
          '</div>' +
          '<h1 class="doc-title">' + escapeHtml(lab.title) + '</h1>' +
          '<p class="doc-subtitle">' + escapeHtml(lab.subtitle) + '</p>' +
          '<div class="progress-track" style="margin-top:12px;"><div class="progress-fill green" style="width:' + pct + '%;"></div></div>' +
        '</header>' +

        '<div class="tabs-bar">' +
          '<button class="tab-btn' + (viewState.labTab === 'setup' ? ' active' : '') + '" data-labtab="setup">1. Sơ đồ &amp; Bảng IP</button>' +
          '<button class="tab-btn' + (viewState.labTab === 'steps' ? ' active' : '') + '" data-labtab="steps">2. Từng bước thực hành (' + checkedCount + '/' + lab.steps.length + ')</button>' +
          '<button class="tab-btn' + (viewState.labTab === 'verify' ? ' active' : '') + '" data-labtab="verify">3. Nghiệm thu &amp; Sửa lỗi</button>' +
        '</div>' +

        tabContentHtml +

        '<div class="player-action-bar">' +
          (prevItem ? '<a href="' + prevItem.hash + '" class="btn btn-secondary">← Mục trước</a>' : '<span></span>') +
          (nextItem
            ? '<button type="button" id="next-lab-syl-btn" class="btn btn-primary">' + (isDone ? 'Sang mục tiếp theo: ' : 'Hoàn thành Lab &amp; Tiếp tục: ') + escapeHtml(nextItem.title) + ' →</button>'
            : '<a href="#/tools/ios-cli" class="btn btn-primary">Đã hoàn thành toàn bộ Lab! Thử Cisco IOS Simulator →</a>') +
        '</div>' +
      '</div>'
    );

    bindCopyButtons(main);

    main.querySelectorAll('[data-labtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.labTab = btn.getAttribute('data-labtab');
        renderLabDetail(main, lab.id);
      });
    });

    main.querySelectorAll('[data-jump-labtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.labTab = btn.getAttribute('data-jump-labtab');
        renderLabDetail(main, lab.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    main.querySelectorAll('.step-checkbox').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var keepY = window.scrollY;
        State.toggleLabStep(lab.id, cb.getAttribute('data-stepid'), lab.steps.length);
        renderLabDetail(main, lab.id);
        syncChrome('lab');
        window.scrollTo(0, keepY);
      });
    });

    var doneBtn = main.querySelector('#toggle-lab-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var keepY = window.scrollY;
        var nowDone = State.toggleLabComplete(lab.id);
        showToast(nowDone ? 'Đã hoàn thành Lab (+150 XP)!' : 'Đã bỏ đánh dấu.');
        renderLabDetail(main, lab.id);
        syncChrome('lab');
        window.scrollTo(0, keepY);
      });
    }

    var nextLabBtn = main.querySelector('#next-lab-syl-btn');
    if (nextLabBtn && nextItem) {
      nextLabBtn.addEventListener('click', function () {
        if (!State.isLabComplete(lab.id)) {
          State.toggleLabComplete(lab.id);
          showToast('Đã hoàn thành Lab (+150 XP)!');
        }
        location.hash = nextItem.hash;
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
        '<div class="card card-compact" style="display:flex;flex-direction:column;">' +
          '<div style="font-size:12px;font-weight:600;color:var(--accent);margin-bottom:4px;">' + escapeHtml(s.license) + '</div>' +
          '<h3 style="margin:0 0 4px;font-size:16.5px;">' + escapeHtml(s.title) + '</h3>' +
          '<div style="font-size:12.8px;color:var(--text-muted);font-weight:500;margin-bottom:8px;">Tác giả / Trường ĐH: ' + escapeHtml(s.author) + '</div>' +
          '<p style="font-size:13.8px;color:var(--text-secondary);margin:0 0 12px;flex:1;">' + escapeHtml(s.uetNote) + '</p>' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border-color);">' +
            '<div style="display:flex;gap:5px;flex-wrap:wrap;flex:1;">' +
              s.usedIn.map(function (u) { return '<span class="badge">' + escapeHtml(u) + '</span>'; }).join('') +
            '</div>' +
            '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Mở tài liệu ' + ICONS.ext + '</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="doc-title" style="margin:0;">Thư viện Giáo trình Đại học Mở &amp; Chuẩn Kỹ thuật Quốc tế</h1></div>' +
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
      '<div style="margin-bottom:14px;">' +
        '<div style="font-size:12.5px;font-weight:600;color:var(--accent);margin-bottom:4px;">' + escapeHtml(meta.university + ' • ' + meta.cohort) + '</div>' +
        '<h1 class="doc-title" style="margin:0;">Lộ Trình Ngành ' + escapeHtml(meta.majorName) + ' (' + meta.admissionCode + ') → Network Engineer</h1>' +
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
        return '<tr><td><strong>' + escapeHtml(s.block) + '</strong></td><td><span class="badge">' + s.credits + ' TC</span></td><td>' + escapeHtml(s.detail) + '</td></tr>';
      }).join('');
      bodyHtml = (
        '<div class="analogy-box" style="margin-top:0;"><h4>' + escapeHtml(UETData.strategySummary.title) + '</h4>' +
          UETData.strategySummary.points.map(function (pt) { return '<div style="margin-top:10px;color:var(--text-secondary);"><strong>' + escapeHtml(pt.heading) + ':</strong> ' + escapeHtml(pt.text) + '</div>'; }).join('') +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-top:0;font-size:17px;">Cấu trúc chính thức Khung Đào tạo CN8 (Mã ngành ' + meta.majorCode + ' — ' + meta.totalCredits + ' tín chỉ)</h3>' +
          '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Khối kiến thức</th><th>Số TC</th><th>Chi tiết các học phần (Khóa QH-2025)</th></tr></thead><tbody>' + structRows + '</tbody></table></div>' +
          '<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">' +
            '<button class="btn btn-primary" data-jump-uet="electives">Mở Bộ Tư Vấn Chọn 36 TC Tự Chọn →</button>' +
            '<button class="btn btn-secondary" data-jump-uet="semesters">Xem Lộ trình Từng Học kỳ (HK1–HK8)</button>' +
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
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><code>' + escapeHtml(c.code) + '</code><strong>' + escapeHtml(c.name) + '</strong><span class="badge">' + c.credits + ' TC</span><span class="badge">' + escapeHtml(c.type) + '</span></div>' +
                '<div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">' + escapeHtml(c.relevance) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');
        return '<div class="card" style="margin-bottom:16px;"><h3 style="margin:0 0 4px;font-size:17px;">' + escapeHtml(sem.name) + '</h3><p style="margin:0 0 10px;color:var(--text-secondary);font-size:14px;"><strong>Trọng tâm kỳ:</strong> ' + escapeHtml(sem.focus) + '</p><div class="key-takeaway" style="margin:0 0 12px;"><strong>Mục tiêu song hành cùng App:</strong> ' + escapeHtml(sem.appGoal) + '</div>' + coursesHtml + '</div>';
      }).join('');
    } else {
      var fCred = (plan.foundation || []).length * 3;
      var cCred = (plan.core || []).length * 3;
      var sCred = (plan.supplementary || []).length * 3;
      var presetsHtml = UETData.presets.map(function (pr) {
        var isCur = plan.trackPreset === pr.id;
        return (
          '<div class="card card-compact" style="border:' + (isCur ? '1.5px solid var(--accent)' : '1px solid var(--border-color)') + ';">' +
            '<span class="badge ' + (isCur ? 'badge-blue' : '') + '">' + escapeHtml(pr.badge) + '</span>' +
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
          var starCls = c.stars >= 5 ? 'badge-green' : (c.stars >= 4 ? 'badge-blue' : '');
          return (
            '<div class="elective-card ' + (isSel ? 'selected' : '') + '" data-bucket="' + bucketKey + '" data-code="' + escapeHtml(c.code) + '">' +
              '<input type="checkbox" class="step-checkbox" style="margin-top:3px;"' + (isSel ? ' checked' : '') + '>' +
              '<div style="flex:1;">' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><code>' + escapeHtml(c.code) + '</code><strong>' + escapeHtml(c.name) + '</strong><span class="badge">' + c.credits + ' TC • ' + escapeHtml(c.semester) + '</span><span class="badge ' + starCls + '">' + escapeHtml(c.tag) + '</span></div>' +
                '<div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Tiên quyết: ' + escapeHtml(c.prereq) + '</div>' +
                '<div style="font-size:13.5px;color:var(--text-secondary);margin-top:5px;">' + escapeHtml(c.reason) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');
        return '<div class="card" style="margin-bottom:18px;"><h3 style="margin-top:0;font-size:17px;">' + escapeHtml(bucketData.title) + '</h3><div style="display:flex;flex-direction:column;gap:8px;">' + cards + '</div></div>';
      };
      bodyHtml = (
        '<div class="credit-sticky-bar"><div style="font-weight:600;font-size:13.8px;">Bộ đếm Tín chỉ Tự chọn đã chọn:</div><div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<span class="badge ' + (fCred === 3 ? 'badge-green' : '') + '">Cơ sở (II.1.2): ' + fCred + ' / 3 TC</span>' +
          '<span class="badge ' + (cCred === 30 ? 'badge-green' : (cCred > 30 ? 'badge-red' : '')) + '">Cốt lõi (II.2.2): ' + cCred + ' / 30 TC</span>' +
          '<span class="badge ' + (sCred === 3 ? 'badge-green' : '') + '">Bổ trợ (III): ' + sCred + ' / 3 TC</span>' +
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
    main.querySelectorAll('[data-uet-course]').forEach(function (card) {
      card.addEventListener('click', function () {
        var keepY = window.scrollY;
        State.toggleUETCourseDone(card.getAttribute('data-uet-course'));
        renderUETPage(main);
        window.scrollTo(0, keepY);
      });
    });
    main.querySelectorAll('.apply-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var keepY = window.scrollY;
        var pr = UETData.presets.find(function (p) { return p.id === btn.getAttribute('data-preset'); });
        if (pr) { State.applyElectivePreset(pr); showToast('Đã áp dụng: ' + pr.name); renderUETPage(main); window.scrollTo(0, keepY); }
      });
    });
    main.querySelectorAll('[data-bucket]').forEach(function (card) {
      card.addEventListener('click', function () {
        var keepY = window.scrollY;
        State.toggleElectiveChoice(card.getAttribute('data-bucket'), card.getAttribute('data-code'));
        renderUETPage(main);
        window.scrollTo(0, keepY);
      });
    });
  }

  // ============================================================================
  // View 6: Tools & Cheatsheet
  // ============================================================================
  function renderToolsPage(main, subtool) {
    var activeTool = subtool || 'subnet';
    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;"><h1 class="doc-title" style="margin:0;">Bộ Công Cụ Thực Hành &amp; Tra Cứu Nhanh</h1></div>' +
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
      return '<div class="card card-compact"><strong style="color:var(--text-primary);">' + escapeHtml(g.term) + '</strong><p style="margin:6px 0 0;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(g.def) + '</p></div>';
    }).join('');

    mount.innerHTML = (
      '<div class="card card-compact" style="margin-bottom:16px;">' +
        '<input id="cheat-search-input" class="form-input" style="max-width:360px;margin-bottom:10px;" value="' + escapeHtml(viewState.cheatQuery) + '" placeholder="Lọc lệnh Cisco IOS / Linux hoặc thuật ngữ...">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + cats.map(function (c) { return '<button class="btn btn-sm ' + (viewState.cheatCategory === c ? 'btn-primary' : 'btn-secondary') + '" data-ccat="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="card" style="margin-bottom:22px;"><h3 style="margin-top:0;font-size:17px;">Bảng Tra Cứu Lệnh (' + filteredCmds.length + ' lệnh)</h3><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Câu lệnh</th><th>Công dụng</th><th>Ví dụ</th><th>Copy</th></tr></thead><tbody>' + (cmdRows || '<tr><td colspan="4">Không tìm thấy.</td></tr>') + '</tbody></table></div></div>' +
      '<div class="section-header"><h3 class="section-title">Từ Điển Thuật Ngữ Mạng (' + filteredGlossary.length + ' mục)</h3></div>' +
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
      '<div class="doc-container">' +
        '<div class="section-header" style="margin-top:0;"><h1 class="doc-title" style="margin:0;">Deploy Web (GitHub Pages / Vercel) &amp; Đồng Bộ User Cloud</h1></div>' +
        '<div class="beginner-bridge" style="margin-top:0;">' +
          '<strong>Kiến trúc Static + BaaS sẵn sàng 100%:</strong> App hoạt động ngay trên trình duyệt với <code>.nojekyll</code>, GitHub Actions, <code>vercel.json</code>, và đã tích hợp sẵn hệ thống <strong>Đăng ký / Đăng nhập User</strong> hỗ trợ cả lưu tách biệt từng User trên trình duyệt lẫn đồng bộ đa thiết bị lên <strong>Supabase Cloud (Miễn phí)</strong>.' +
        '</div>' +

        '<div class="card" style="margin-bottom:18px;">' +
          '<h3 style="margin-top:0;font-size:17px;">Bước 1: Bật Lưu Tiến Trình User Trên Cloud (Supabase Free — 2 phút)</h3>' +
          '<ol style="color:var(--text-secondary);">' +
            '<li>Đăng ký tài khoản miễn phí tại <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">supabase.com</a> → <strong>New Project</strong>.</li>' +
            '<li>Vào mục <strong>SQL Editor</strong> ở thanh trái Supabase → dán đoạn SQL tạo bảng <code>user_progress</code> kèm bảo mật Row-Level Security (mỗi user chỉ đọc/ghi đúng dữ liệu của mình) và bấm <strong>Run</strong>:</li>' +
          '</ol>' +
          renderCLIBlock([{ cmd: CloudConfig.SUPABASE_SETUP_SQL, desc: 'Chạy 1 lần trong Supabase SQL Editor' }], 'SQL Tạo Bảng Lưu Tiến Trình User') +
          '<p style="font-size:13.8px;color:var(--text-secondary);margin:10px 0 12px;">3. Vào <strong>Project Settings → API</strong> copy <code>Project URL</code> và <code>anon public key</code> dán vào file <code>js/cloud-config.js</code> (hoặc bấm nút dưới đây để nhập trực tiếp trong App).</p>' +
          '<button id="deploy-open-cloud-btn" class="btn btn-primary btn-sm">Mở Cấu Hình Kết Nối Cloud Ngay</button>' +
        '</div>' +

        '<div class="card" style="margin-bottom:18px;">' +
          '<h3 style="margin-top:0;font-size:17px;">Bước 2: Đẩy lên GitHub &amp; Bật GitHub Pages / Vercel</h3>' +
          renderCLIBlock(gitCmds, 'Push GitHub Repo') +
          '<div class="grid-2" style="margin-top:14px;">' +
            '<div class="card card-compact"><span class="badge">GitHub Pages</span><p style="font-size:13.5px;color:var(--text-secondary);margin:8px 0 0;">Vào <strong>Settings → Pages → Source: GitHub Actions</strong> (hoặc branch <code>main</code>). Link web <code>https://&lt;user&gt;.github.io/uet-neteng-roadmap/</code> sẵn sàng sau 30 giây.</p></div>' +
            '<div class="card card-compact"><span class="badge">Vercel / Netlify</span><p style="font-size:13.5px;color:var(--text-secondary);margin:8px 0 0;">Import repository từ GitHub và nhấn <strong>Deploy</strong> (không cần Build Command, giữ nguyên thư mục gốc).</p></div>' +
          '</div>' +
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
  // Search, Collapsible Course Sidebar & Hash Router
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
          return '<div class="search-result-item" data-href="' + r.hash + '"><span class="search-result-type">' + escapeHtml(r.type) + '</span><div style="min-width:0;"><div style="font-weight:600;font-size:13.5px;">' + escapeHtml(r.title) + '</div><div style="font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(r.sub) + '</div></div></div>';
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

    try {
      if (localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1') {
        document.body.classList.add('sidebar-collapsed');
      }
    } catch (e) {}

    function closeDrawer() {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    }

    function toggleSidebarPanel() {
      if (window.innerWidth > 1080 && document.body.classList.contains('in-course-player')) {
        var isCollapsed = document.body.classList.toggle('sidebar-collapsed');
        try { localStorage.setItem(SIDEBAR_STORAGE_KEY, isCollapsed ? '1' : '0'); } catch (e) {}
      } else {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('open');
      }
    }

    if (menuToggle) menuToggle.addEventListener('click', toggleSidebarPanel);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebarPanel();
      }
    });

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

    var inPlayer = (section === 'lesson' || section === 'lab');
    document.body.classList.toggle('in-course-player', inPlayer);
    if (!inPlayer) {
      renderCourseSidebar('', '');
    }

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
