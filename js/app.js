(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  var Auth, CloudConfig, State, CcnaData, AcademicCatalog, Phases, AllLessons, AllLabs, Cheatsheet, Glossary;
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
    ccnaDomainFilter: 'all',
    activeCcnaId: 'ccna-01',
    ccnaQuizSelection: {},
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
    activeHomeModule: '',
    showAllHomeModules: false,
    quizSelection: {},
    authTab: 'login',
    authError: '',
    regColor: '#0056d2'
  };

  var ICONS = {
    panel: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    search: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    sun: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>',
    moon: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    save: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    ext: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    book: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    lab: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    check: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    award: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    sliders: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    terminal: '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    chevron: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>'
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
            '<span class="syllabus-check">' + (it.done ? ICONS.check : (it.kind === 'lab' ? ICONS.lab : ICONS.book)) + '</span>' +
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
          '<a href="#/ccna" class="badge">Chứng chỉ CCNA</a>' +
          '<a href="#/tools/subnet" class="badge">Subnet</a>' +
          '<a href="#/tools/ios-cli" class="badge">IOS CLI</a>' +
          '<a href="#/sources" class="badge">Thư viện giáo trình</a>' +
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
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
          '<div>' +
            '<div style="font-weight:700;font-size:15px;">' + escapeHtml(ph.title) + '</div>' +
            (ph.subtitle ? '<div style="font-size:13px;color:var(--text-muted);margin-top:3px;">' + escapeHtml(ph.subtitle) + '</div>' : '') +
          '</div>' +
          '<span class="badge badge-blue">RFC FRAME SPEC</span>' +
        '</div>' +
        '<div class="rfc-bit-ruler" aria-hidden="true">' +
          '<span>00 · · · · 07</span>' +
          '<span>08 · · · · 15</span>' +
          '<span>16 · · · · 23</span>' +
          '<span>24 · · · · 31 BITS</span>' +
        '</div>' +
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
          '<span class="cli-title-wrap"><span class="cli-window-dots" aria-hidden="true"><span></span><span></span><span></span></span><span class="cli-header-label">' + escapeHtml(label || 'Cisco IOS CLI') + '</span></span>' +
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
      themeBtn.innerHTML = (st.theme === 'dark' ? ICONS.sun + ' <span class="hide-sm">Sáng</span>' : ICONS.moon + ' <span class="hide-sm">Tối</span>');
    }
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', st.theme === 'dark' ? '#060913' : '#eef2f8');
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
        if (user.syncStatus === 'syncing') {
          dotEl.classList.add('syncing');
          lblEl.textContent = 'Đang lưu...';
        } else if (user.syncStatus === 'auth_expired') {
          dotEl.classList.add('error');
          lblEl.textContent = 'Phiên hết hạn';
        } else if (user.syncStatus === 'synced') {
          dotEl.classList.add('synced');
          lblEl.textContent = 'Đã lưu tiến độ';
        } else {
          dotEl.classList.add('local');
          lblEl.textContent = 'Đã lưu trên máy';
        }
      } else if (user.mode === 'local') {
        dotEl.classList.add('local');
        lblEl.textContent = user.cohort || 'Đã lưu trên máy';
      } else {
        lblEl.textContent = 'Đăng nhập / Lưu';
      }
    }

    document.querySelectorAll('#top-nav .top-nav-link, #mobile-bottom-nav .mobile-tab-link').forEach(function (el) {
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
    if (!Auth.isGuest()) {
      viewState.authTab = 'account';
    } else if (defaultTab === 'login' || defaultTab === 'register') {
      viewState.authTab = defaultTab;
    } else {
      viewState.authTab = 'login';
    }
    viewState.authError = '';
    document.getElementById('auth-modal').classList.add('open');
    renderAuthModalBody();
  }

  function renderAuthModalBody() {
    var container = document.getElementById('auth-modal-body');
    if (!container) return;

    var user = Auth.getCurrentUser();
    var isGuest = Auth.isGuest();
    var errHtml = viewState.authError ? '<div class="auth-error-msg">' + escapeHtml(viewState.authError) + '</div>' : '';

    if (!isGuest) {
      container.innerHTML = errHtml + (
        '<div class="card card-compact" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
          '<span class="user-avatar-circle" style="width:40px;height:40px;font-size:14px;background:' + escapeHtml(user.avatarColor) + ';">' + escapeHtml(Auth.getInitials(user.displayName)) + '</span>' +
          '<div style="flex:1;min-width:160px;">' +
            '<div style="font-weight:700;font-size:15px;">' + escapeHtml(user.displayName) + '</div>' +
            '<div style="font-size:12.5px;color:var(--text-muted);">' + escapeHtml(user.email || user.identifier || '') + '</div>' +
          '</div>' +
          '<button id="auth-logout-btn" class="btn btn-danger-outline btn-sm">Đăng xuất</button>' +
        '</div>'
      );

      var logoutBtn = container.querySelector('#auth-logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
          Auth.logout();
          document.getElementById('auth-modal').classList.remove('open');
          showToast('Đã đăng xuất về chế độ Khách.');
          route();
        });
      }
      return;
    }

    if (viewState.authTab !== 'login' && viewState.authTab !== 'register') {
      viewState.authTab = 'login';
    }

    var tabButtons = (
      '<div class="auth-tabs">' +
        '<button class="tab-btn' + (viewState.authTab === 'login' ? ' active' : '') + '" data-authtab="login">Đăng nhập</button>' +
        '<button class="tab-btn' + (viewState.authTab === 'register' ? ' active' : '') + '" data-authtab="register">Tạo tài khoản</button>' +
      '</div>'
    );

    var body = '';

    if (viewState.authTab === 'login') {
      body = (
        '<form id="auth-login-form">' +
          '<div class="form-group"><label class="form-label">Email</label><input id="login-id" class="form-input" type="email" required autocomplete="username" placeholder="vd: 25022035@vnu.edu.vn"></div>' +
          '<div class="form-group"><label class="form-label">Mật khẩu</label><input id="login-pass" class="form-input" type="password" required autocomplete="current-password" placeholder="Nhập mật khẩu..."></div>' +
          '<button type="submit" id="auth-login-submit" class="btn btn-primary" style="width:100%;">Đăng nhập</button>' +
        '</form>'
      );
    } else {
      body = (
        '<form id="auth-register-form">' +
          '<div class="form-group"><label class="form-label">Tên</label><input id="reg-name" class="form-input" required autocomplete="name" placeholder="vd: Trần Thành Trung"></div>' +
          '<div class="form-group"><label class="form-label">Email</label><input id="reg-id" class="form-input" type="email" required autocomplete="email" placeholder="vd: 25022035@vnu.edu.vn"></div>' +
          '<div class="form-group"><label class="form-label">Mật khẩu</label><input id="reg-pass" class="form-input" type="password" minlength="6" required autocomplete="new-password" placeholder="Tối thiểu 6 ký tự"></div>' +
          '<button type="submit" id="auth-register-submit" class="btn btn-primary" style="width:100%;">Tạo tài khoản</button>' +
        '</form>'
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

    var loginForm = container.querySelector('#auth-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        viewState.authError = '';
        var submitBtn = container.querySelector('#auth-login-submit');
        var origText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Đang đăng nhập...';
        }
        try {
          await Auth.login({
            identifier: container.querySelector('#login-id').value,
            password: container.querySelector('#login-pass').value,
            mergeGuestProgress: true
          });
          document.getElementById('auth-modal').classList.remove('open');
          showToast('Đăng nhập thành công! Chào ' + Auth.getCurrentUser().displayName);
          route();
        } catch (err) {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origText;
          }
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
        var submitBtn = container.querySelector('#auth-register-submit');
        var origText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Đang tạo tài khoản...';
        }
        try {
          await Auth.register({
            displayName: container.querySelector('#reg-name').value,
            identifier: container.querySelector('#reg-id').value,
            password: container.querySelector('#reg-pass').value,
            mergeGuestProgress: true
          });
          document.getElementById('auth-modal').classList.remove('open');
          showToast('Tạo tài khoản thành công! Chào ' + Auth.getCurrentUser().displayName);
          route();
        } catch (err) {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origText;
          }
          viewState.authError = err.message || 'Đăng ký thất bại.';
          renderAuthModalBody();
        }
      });
    }
  }

  // ============================================================================
  // View 1: NOC Packet Engineering Command Deck (#/dashboard)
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
    var resumeLabel = st.lastActiveItem ? st.lastActiveItem.title : nextItem.title;
    var resumeActionText = st.lastActiveItem ? 'Học tiếp ngay →' : 'Bắt đầu ngay →';

    if (!viewState.activeHomeModule) {
      viewState.activeHomeModule = (nextItem && nextItem.phaseId) ? nextItem.phaseId : 'phase-1';
    }

    var osiMeta = [
      { osi: 'L1–L2', short: 'HOST / PHY', sub: 'Cáp & Frame' },
      { osi: 'L2', short: 'SW-CORE', sub: 'VLAN & STP' },
      { osi: 'L3', short: 'RTR-EDGE', sub: 'IP & OSPF' },
      { osi: 'L4–L7', short: 'SEC-WAN', sub: 'ACL & NAT' }
    ];

    var moduleData = COURSE_MODULES.map(function (mod, mIdx) {
      var ph = Phases.find(function (p) { return p.id === mod.phaseId; });
      if (!ph) return null;
      var items = mod.ids.map(resolveSyllabusItem).filter(Boolean);
      var doneCount = items.filter(function (it) { return it.done; }).length;
      var totalMins = items.reduce(function (acc, it) { return acc + (it.minutes || 20); }, 0);
      var pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;
      return {
        mod: mod,
        mIdx: mIdx,
        phase: ph,
        items: items,
        doneCount: doneCount,
        totalMins: totalMins,
        pct: pct,
        meta: osiMeta[mIdx] || { osi: 'NET', short: 'MOD', sub: '' }
      };
    }).filter(Boolean);

    var nodeXs = [48, 156, 264, 372];
    var nocLinksSvg = [0, 1, 2].map(function (i) {
      var x1 = nodeXs[i] + 22;
      var x2 = nodeXs[i + 1] - 22;
      var isLit = moduleData[i] && moduleData[i].doneCount > 0;
      return (
        '<line class="noc-link' + (isLit ? ' lit' : '') + '" x1="' + x1 + '" y1="54" x2="' + x2 + '" y2="54" />' +
        '<circle class="noc-packet-pulse' + (i === 1 ? ' delay-1' : (i === 2 ? ' delay-2' : '')) + '" r="3.4" cy="54">' +
          '<animate attributeName="cx" from="' + x1 + '" to="' + x2 + '" dur="' + (2.1 + i * 0.25) + 's" repeatCount="indefinite" />' +
        '</circle>'
      );
    }).join('');

    var nocNodesSvg = moduleData.map(function (md, idx) {
      var x = nodeXs[idx];
      var isSel = !viewState.showAllHomeModules && viewState.activeHomeModule === md.mod.phaseId;
      var isComplete = md.doneCount === md.items.length && md.items.length > 0;
      var statusCls = isComplete ? ' is-done' : (isSel ? ' is-active' : '');
      return (
        '<g class="noc-node' + statusCls + '" data-jump-mod="' + md.mod.phaseId + '" role="button" tabindex="0" aria-label="Xem Module ' + (idx + 1) + ': ' + escapeHtml(md.phase.title) + '">' +
          '<circle class="noc-node-halo" cx="' + x + '" cy="54" r="26" />' +
          '<circle class="noc-node-ring" cx="' + x + '" cy="54" r="20" />' +
          '<text x="' + x + '" y="58" text-anchor="middle" class="noc-node-code">' + escapeHtml(md.meta.osi) + '</text>' +
          '<text x="' + x + '" y="94" text-anchor="middle" class="noc-node-name">' + escapeHtml(md.meta.short) + '</text>' +
          '<text x="' + x + '" y="110" text-anchor="middle" class="noc-node-stat">' + md.doneCount + '/' + md.items.length + ' (' + md.pct + '%)</text>' +
        '</g>'
      );
    }).join('');

    var phaseCardsHtml = moduleData.map(function (md) {
      var isActive = !viewState.showAllHomeModules && viewState.activeHomeModule === md.mod.phaseId;
      return (
        '<button type="button" class="phase-card' + (isActive ? ' active' : '') + '" data-select-mod="' + md.mod.phaseId + '">' +
          '<div class="phase-card-top">' +
            '<span class="phase-code">MOD 0' + (md.mIdx + 1) + '</span>' +
            '<span class="phase-osi-pill">' + escapeHtml(md.meta.osi) + '</span>' +
          '</div>' +
          '<div class="phase-card-title">' + escapeHtml(md.phase.title.replace(/^Module \d+:\s*/i, '')) + '</div>' +
          '<div class="module-mini-bar" aria-hidden="true"><span class="module-mini-fill" style="width:' + md.pct + '%;"></span></div>' +
          '<div class="phase-card-foot">' +
            '<span>' + md.doneCount + '/' + md.items.length + ' mục</span>' +
            '<span>' + md.pct + '% • ~' + (Math.round(md.totalMins / 60 * 10) / 10) + 'h</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var visibleModules = viewState.showAllHomeModules
      ? moduleData
      : moduleData.filter(function (md) { return md.mod.phaseId === viewState.activeHomeModule; });
    if (visibleModules.length === 0 && moduleData.length > 0) visibleModules = [moduleData[0]];

    var circuitModulesHtml = visibleModules.map(function (md) {
      var unitsHtml = md.items.map(function (it, uIdx) {
        var unitNum = String(uIdx + 1).padStart(2, '0');
        var isNextTarget = nextItem && nextItem.id === it.id;
        return (
          '<a href="' + it.hash + '" class="circuit-item-card' + (it.done ? ' done' : '') + (isNextTarget ? ' is-next' : '') + '">' +
            '<div class="circuit-item-top">' +
              '<span class="circuit-unit-idx">#' + unitNum + '</span>' +
              '<span class="home-row-kind' + (it.kind === 'lab' ? ' lab' : '') + '">' + escapeHtml(it.kindLabel) + '</span>' +
              '<span class="circuit-mins">~' + it.minutes + 'p</span>' +
              '<span class="syllabus-check' + (it.done ? ' is-done' : '') + '">' + (it.done ? ICONS.check : (it.kind === 'lab' ? ICONS.lab : ICONS.book)) + '</span>' +
            '</div>' +
            '<div class="circuit-item-title">' + escapeHtml(it.title) + '</div>' +
            '<div class="circuit-item-sub">' + escapeHtml(it.subtitle) + '</div>' +
          '</a>'
        );
      }).join('');

      return (
        '<div class="circuit-module-panel">' +
          '<div class="circuit-panel-head">' +
            '<div>' +
              '<div class="circuit-panel-kicker">MODULE 0' + (md.mIdx + 1) + ' • ' + escapeHtml(md.meta.osi) + ' • ' + md.doneCount + '/' + md.items.length + ' HOÀN THÀNH</div>' +
              '<h3>' + escapeHtml(md.phase.title.replace(/^Module \d+:\s*/i, '')) + '</h3>' +
              '<p>' + escapeHtml(md.phase.description) + '</p>' +
            '</div>' +
            '<div class="circuit-panel-pct">' + md.pct + '%</div>' +
          '</div>' +
          '<div class="circuit-grid">' + unitsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    var guestPromptHtml = isGuest ? (
      '<div class="guest-banner">' +
        '<div>' +
          '<strong style="font-size:14px;">Chế độ Khách:</strong>' +
          '<span style="font-size:13.5px;color:var(--text-secondary);margin-left:6px;">Đăng nhập hoặc tạo tài khoản miễn phí để mở khóa Gia sư Gemini AI &amp; đồng bộ tiến trình Cloud.</span>' +
        '</div>' +
        '<button id="dash-open-register" class="btn btn-secondary btn-sm">Tạo tài khoản / Đăng nhập</button>' +
      '</div>'
    ) : '';

    var ccnaTotal = (CcnaData && CcnaData.lessons) ? CcnaData.lessons.length : 13;

    main.innerHTML = (
      '<section class="noc-hero">' +
        '<div class="noc-hero-copy">' +
          '<div class="noc-eyebrow"><span class="led-dot" aria-hidden="true"></span>NOC WORKBENCH // RFC &amp; CISCO IOS LAB ENVIRONMENT</div>' +
          '<h1>Từ Gói Tin Đầu Tiên Đến Kỹ Sư Mạng Thực Chiến</h1>' +
          '<p>' + (isGuest ? 'Môi trường học Network Engineer trực quan chuẩn Đại học Mỹ kèm mô phỏng đường đi gói tin, 13 Lab Cisco Packet Tracer &amp; Terminal IOS.' : 'Chào mừng trở lại, <strong>' + escapeHtml(user.displayName) + '</strong>. Hệ thống Lab, mô phỏng gói tin và lộ trình CCNA 200-301 đã sẵn sàng.') + '</p>' +
          '<div class="uni-strip">' +
            '<span class="uni-pill">UC Berkeley CS168</span>' +
            '<span class="uni-pill">Stanford CS144</span>' +
            '<span class="uni-pill">MIT 6.033</span>' +
            '<span class="uni-pill">UMass Kurose-Ross</span>' +
            '<span class="uni-pill">Cisco CCNA 200-301</span>' +
          '</div>' +
          '<div class="mission-launch-card">' +
            '<div class="mission-meta">' +
              '<div class="mission-kicker">' + (st.lastActiveItem ? 'ĐANG HỌC DỞ • RESUME' : 'NHIỆM VỤ TIẾP THEO') + '</div>' +
              '<div class="mission-title">' + escapeHtml(resumeLabel) + '</div>' +
            '</div>' +
            '<div class="mission-actions">' +
              '<a href="' + escapeHtml(resumeHref) + '" class="btn btn-primary">' + resumeActionText + '</a>' +
              '<a href="#/lab/lab-00" class="btn btn-secondary">Lab 00: Packet Tracer</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="noc-telemetry-panel">' +
          '<div class="telemetry-top">' +
            '<div>' +
              '<div class="telemetry-kicker">PACKET PATH TELEMETRY</div>' +
              '<div class="telemetry-rank">' + escapeHtml(stats.rankTitle) + '</div>' +
            '</div>' +
            '<span class="badge badge-teal"><span class="led-dot" aria-hidden="true"></span>' + (stats.streak || 0) + ' ngày streak</span>' +
          '</div>' +

          '<svg class="noc-live-svg" viewBox="0 0 420 124" role="img" aria-label="Sơ đồ 4 chặng lộ trình Network Engineer">' +
            nocLinksSvg +
            nocNodesSvg +
          '</svg>' +

          '<div class="telemetry-progress-row">' +
            '<div class="telemetry-pct-big">' + stats.overallPercent + '%</div>' +
            '<div style="flex:1;min-width:0;">' +
              '<div style="display:flex;justify-content:space-between;font-size:11.6px;margin-bottom:5px;">' +
                '<span style="color:#94a3b8;">Tiến độ tổng lộ trình</span>' +
                '<strong style="color:#38bdf8;font-variant-numeric:tabular-nums;">' + stats.xp + ' XP</strong>' +
              '</div>' +
              '<div class="progress-track telemetry-track"><div class="progress-fill green" style="width:' + stats.overallPercent + '%;"></div></div>' +
            '</div>' +
          '</div>' +

          '<div class="progress-kpi-row">' +
            '<div class="progress-kpi-tile"><div class="progress-kpi-val">' + stats.lessonsDone + '/' + stats.totalLessons + '</div><div class="progress-kpi-lbl">Bài đọc</div></div>' +
            '<div class="progress-kpi-tile"><div class="progress-kpi-val">' + stats.labsDone + '/' + stats.totalLabs + '</div><div class="progress-kpi-lbl">Lab PT</div></div>' +
            '<div class="progress-kpi-tile"><div class="progress-kpi-val">' + stats.ccnaDone + '/' + ccnaTotal + '</div><div class="progress-kpi-lbl">CCNA</div></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      guestPromptHtml +

      '<div class="section-header" style="margin-top:6px;">' +
        '<div>' +
          '<div class="section-eyebrow">INTERACTIVE LAB STUDIO</div>' +
          '<h2 class="section-title">Chứng chỉ CCNA 200-301 &amp; Công cụ Thực hành</h2>' +
        '</div>' +
      '</div>' +

      '<div class="bento-workbench-grid">' +
        '<a href="#/ccna" class="bento-card bento-featured">' +
          '<div class="bento-card-top">' +
            '<div class="bento-card-icon">' + ICONS.award + '</div>' +
            '<span class="badge badge-blue">' + stats.ccnaDone + '/' + ccnaTotal + ' bài CCNA</span>' +
          '</div>' +
          '<div class="bento-eyebrow">CERTIFICATION STUDIO • 200-301</div>' +
          '<h3>Chứng chỉ Cisco CCNA 200-301</h3>' +
          '<p>13 video nối tiếp Day 1 → 61 (Jeremy\'s IT Lab) kèm tổng hợp lý thuyết, mẹo bẫy thi &amp; trắc nghiệm chấm điểm theo 6 Domain chuẩn Cisco.</p>' +
          '<div class="domain-mini-meter" title="Phân bổ 6 Domain CCNA: 20% / 20% / 25% / 10% / 15% / 10%">' +
            '<span style="flex:20;" class="seg-1"></span>' +
            '<span style="flex:20;" class="seg-2"></span>' +
            '<span style="flex:25;" class="seg-3"></span>' +
            '<span style="flex:10;" class="seg-4"></span>' +
            '<span style="flex:15;" class="seg-5"></span>' +
            '<span style="flex:10;" class="seg-6"></span>' +
          '</div>' +
          '<div class="bento-card-meta"><span>Vào CCNA Cinema Studio</span><span>→</span></div>' +
        '</a>' +

        '<a href="#/tools/subnet" class="bento-card">' +
          '<div class="bento-card-top">' +
            '<div class="bento-card-icon teal">' + ICONS.sliders + '</div>' +
            '<span class="badge badge-teal">32-bit Visual</span>' +
          '</div>' +
          '<div class="bento-eyebrow">IPV4 BITWISE ENGINE</div>' +
          '<div class="bento-binary-preview" aria-hidden="true">' +
            '<span class="net">11000000.10101000.00001010</span>.<span class="host">01001011</span> <span class="cidr">/24</span>' +
          '</div>' +
          '<h3>Máy tính Subnetting &amp; VLSM</h3>' +
          '<p>Phân tích bit Net/Host trực quan, tính bước nhảy Magic Number và chia subnet VLSM tự động.</p>' +
          '<div class="bento-card-meta"><span>Mở công cụ Subnet</span><span>→</span></div>' +
        '</a>' +

        '<a href="#/tools/ios-cli" class="bento-card">' +
          '<div class="bento-card-top">' +
            '<div class="bento-card-icon">' + ICONS.terminal + '</div>' +
            '<span class="badge">' + (stats.iosDone || 0) + '/5 thử thách</span>' +
          '</div>' +
          '<div class="bento-eyebrow">VIRTUAL CATALYST &amp; ISR</div>' +
          '<div class="bento-term-preview" aria-hidden="true">' +
            '<span class="prompt">Switch(config-if)#</span> switchport mode trunk' +
          '</div>' +
          '<h3>Cisco IOS CLI Simulator</h3>' +
          '<p>Thực hành gõ lệnh chuyển mode, tạo VLAN, Trunking và Router-on-a-Stick có chấm tự động.</p>' +
          '<div class="bento-card-meta"><span>Mở Terminal IOS</span><span>→</span></div>' +
        '</a>' +
      '</div>' +

      '<section id="roadmap-matrix">' +
        '<div class="section-header" style="margin-top:28px;">' +
          '<div>' +
            '<div class="section-eyebrow">CURRICULUM STACK // 4 MODULES • 29 UNITS</div>' +
            '<h2 class="section-title">Lộ Trình Kỹ Sư Mạng &amp; Phòng Lab Packet Tracer</h2>' +
          '</div>' +
          '<button type="button" id="toggle-all-mods-btn" class="btn btn-secondary btn-sm">' + (viewState.showAllHomeModules ? 'Xem theo từng Module' : 'Xem cả 4 Module') + '</button>' +
        '</div>' +
        '<div class="phase-selector-grid">' + phaseCardsHtml + '</div>' +
        circuitModulesHtml +
      '</section>'
    );

    var openRegBtn = main.querySelector('#dash-open-register');
    if (openRegBtn) {
      openRegBtn.addEventListener('click', function () { openAuthModal('register'); });
    }

    main.querySelectorAll('[data-select-mod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var keepY = window.scrollY;
        viewState.activeHomeModule = btn.getAttribute('data-select-mod');
        viewState.showAllHomeModules = false;
        renderDashboard(main);
        window.scrollTo(0, keepY);
      });
    });

    main.querySelectorAll('[data-jump-mod]').forEach(function (node) {
      var triggerJump = function () {
        viewState.activeHomeModule = node.getAttribute('data-jump-mod');
        viewState.showAllHomeModules = false;
        renderDashboard(main);
        var matrix = document.getElementById('roadmap-matrix');
        if (matrix) matrix.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      node.addEventListener('click', triggerJump);
      node.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerJump();
        }
      });
    });

    var toggleAllBtn = main.querySelector('#toggle-all-mods-btn');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', function () {
        var keepY = window.scrollY;
        viewState.showAllHomeModules = !viewState.showAllHomeModules;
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
          (function () {
            var cleanRef = String(lesson.uetLink || '').replace(/\s*\|\s*[^|]*UET[^|]*/gi, '').replace(/\s*\(CN8[^)]*\)/gi, '').trim();
            return cleanRef ? '<div class="doc-uet-link">Tham chiếu: ' + escapeHtml(cleanRef) + '</div>' : '';
          })() +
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
      '<div class="section-header" style="margin-top:0;"><h1 class="doc-title" style="margin:0;">Thư viện giáo trình</h1></div>' +
      '<div class="beginner-bridge" style="margin-top:0;margin-bottom:20px;">' + escapeHtml(cat.intro) + '</div>' +
      '<div class="grid-2">' + cards + '</div>'
    );
  }

  // ============================================================================
  // View 5: Cisco CCNA 200-301 Video Hub, Theory Synthesis & Exercises (#/ccna)
  // ============================================================================
  function renderCcnaPage(main, lessonId) {
    var data = CcnaData || { examMeta: { domains: [] }, lessons: [] };
    var allCcna = data.lessons || [];
    if (allCcna.length === 0) {
      main.innerHTML = '<div class="card">Chưa có dữ liệu CCNA.</div>';
      return;
    }

    if (lessonId) {
      var foundById = allCcna.find(function (l) { return l.id === lessonId; });
      if (foundById) viewState.activeCcnaId = foundById.id;
    }

    var filtered = allCcna.filter(function (l) {
      return viewState.ccnaDomainFilter === 'all' || l.domainId === viewState.ccnaDomainFilter;
    });
    if (filtered.length === 0) filtered = allCcna;

    var cur = filtered.find(function (l) { return l.id === viewState.activeCcnaId; }) || filtered[0];
    viewState.activeCcnaId = cur.id;

    var st = State.get();
    var doneCount = allCcna.filter(function (l) { return Boolean(st.completedCcna && st.completedCcna[l.id]); }).length;
    var pct = Math.round((doneCount / allCcna.length) * 100);
    var isCurDone = State.isCcnaDone(cur.id);
    var savedQuiz = (st.ccnaQuizScores && st.ccnaQuizScores[cur.id]) || null;

    var curIdx = filtered.findIndex(function (l) { return l.id === cur.id; });
    var prevCcna = curIdx > 0 ? filtered[curIdx - 1] : null;
    var nextCcna = curIdx !== -1 && curIdx < filtered.length - 1 ? filtered[curIdx + 1] : null;

    var domainCardsHtml = (
      '<button type="button" class="ccna-domain-card' + (viewState.ccnaDomainFilter === 'all' ? ' active' : '') + '" data-ccnadom="all">' +
        '<div style="font-size:11.5px;font-weight:700;color:var(--accent);">Tất cả (' + allCcna.length + ' bài)</div>' +
        '<div style="font-weight:700;font-size:13.8px;margin-top:2px;">Toàn bộ 6 Domain CCNA</div>' +
        '<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Lộ trình đầy đủ chuẩn 200-301</div>' +
      '</button>' +
      data.examMeta.domains.map(function (dom) {
        var pctVal = parseInt(dom.weight, 10) || 15;
        return (
          '<button type="button" class="ccna-domain-card' + (viewState.ccnaDomainFilter === dom.id ? ' active' : '') + '" data-ccnadom="' + dom.id + '">' +
            '<div style="font-size:11.5px;font-weight:700;color:var(--accent);">Trọng số thi: ' + escapeHtml(dom.weight) + '</div>' +
            '<div style="font-weight:700;font-size:13.5px;margin-top:2px;">' + escapeHtml(dom.name) + '</div>' +
            '<div style="font-size:11.8px;color:var(--text-muted);margin-top:2px;">' + escapeHtml(dom.vi) + '</div>' +
            '<div class="ccna-dom-meter" aria-hidden="true"><span style="width:' + Math.min(100, pctVal * 3) + '%;"></span></div>' +
          '</button>'
        );
      }).join('')
    );

    var lessonPillsHtml = filtered.map(function (l) {
      var done = Boolean(st.completedCcna && st.completedCcna[l.id]);
      return (
        '<button type="button" class="ccna-lesson-pill' + (l.id === cur.id ? ' active' : '') + (done ? ' done' : '') + '" data-ccnaid="' + escapeHtml(l.id) + '">' +
          '<span class="ccna-lesson-num">' + (done ? '✓' : l.order) + '</span>' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="font-size:11.2px;font-weight:600;color:var(--text-muted);">' + escapeHtml(l.dayLabel || ('Bài ' + l.order)) + ' • ' + escapeHtml(l.creator) + ' • ' + escapeHtml(l.durationHint) + '</div>' +
            '<div style="font-size:13.4px;font-weight:700;line-height:1.35;margin-top:2px;">' + escapeHtml(l.title) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var theoryHtml = cur.theoryBlocks.map(function (tb) {
      return (
        '<div class="card card-compact" style="margin-bottom:12px;">' +
          '<h4 style="margin:0 0 8px;font-size:15.5px;color:var(--text-primary);">' + escapeHtml(tb.heading) + '</h4>' +
          '<ul style="margin:0;padding-left:20px;color:var(--text-secondary);font-size:14.4px;">' +
            tb.bullets.map(function (b) { return '<li style="margin-bottom:5px;">' + escapeHtml(b) + '</li>'; }).join('') +
          '</ul>' +
        '</div>'
      );
    }).join('');

    var exercisesHtml = cur.exercises.map(function (ex, exIdx) {
      return (
        '<div class="ccna-exercise-item">' +
          '<div style="font-weight:600;font-size:14.4px;color:var(--text-primary);">' + escapeHtml(ex.prompt) + '</div>' +
          '<details>' +
            '<summary>Xem hướng dẫn &amp; đáp án chi tiết (' + (exIdx + 1) + ')</summary>' +
            '<div class="ccna-solution-box">' + escapeHtml(ex.solution) + '</div>' +
          '</details>' +
        '</div>'
      );
    }).join('');

    var quizSel = viewState.ccnaQuizSelection[cur.id] || {};
    var quizQuestionsHtml = cur.quiz.map(function (item, qIdx) {
      var picked = quizSel[qIdx];
      var submitted = quizSel._submitted === true;
      var optsHtml = item.options.map(function (opt, oIdx) {
        var cls = 'quiz-option';
        if (submitted) {
          if (oIdx === item.answer) cls += ' correct';
          else if (picked === oIdx && oIdx !== item.answer) cls += ' wrong';
        }
        return '<label class="' + cls + '"><input type="radio" name="ccna-q-' + qIdx + '" value="' + oIdx + '"' + (picked === oIdx ? ' checked' : '') + '><span>' + escapeHtml(opt) + '</span></label>';
      }).join('');
      return (
        '<div class="quiz-question">' +
          '<div style="font-weight:700;margin-bottom:8px;font-size:14.6px;">Câu ' + (qIdx + 1) + ': ' + escapeHtml(item.q) + '</div>' +
          optsHtml +
          (submitted ? '<div class="quiz-explanation"><strong>Giải thích:</strong> ' + escapeHtml(item.explanation) + '</div>' : '') +
        '</div>'
      );
    }).join('');

    var bonusVideosHtml = '';
    if (Array.isArray(data.bonusVideos) && data.bonusVideos.length > 0) {
      bonusVideosHtml = (
        '<div class="section-header" style="margin-top:28px;">' +
          '<div>' +
            '<h3 class="section-title">Video bổ trợ xem thêm (NetworkChuck)</h3>' +
            '<div style="font-size:13px;color:var(--text-muted);">Tách riêng khỏi mạch chính Jeremy\'s IT Lab để bạn xem thêm góc nhìn trực quan khi cần</div>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2">' +
          data.bonusVideos.map(function (bv) {
            return (
              '<div class="card card-compact">' +
                '<div style="font-size:11.8px;font-weight:700;color:var(--accent);margin-bottom:4px;">' + escapeHtml(bv.creator) + '</div>' +
                '<h4 style="margin:0 0 6px;font-size:15px;">' + escapeHtml(bv.title) + '</h4>' +
                '<p style="margin:0 0 10px;font-size:13.3px;color:var(--text-secondary);">' + escapeHtml(bv.desc) + '</p>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
                  '<a href="https://www.youtube.com/watch?v=' + escapeHtml(bv.youtubeId) + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Xem trên YouTube ' + ICONS.ext + '</a>' +
                '</div>' +
                '<details style="margin-top:10px;">' +
                  '<summary style="cursor:pointer;font-size:13px;font-weight:600;color:var(--accent);">Mở trình phát ngay tại đây</summary>' +
                  '<div class="yt-embed-wrap" style="margin:10px 0 0;"><iframe src="https://www.youtube.com/embed/' + escapeHtml(bv.youtubeId) + '?rel=0" title="' + escapeHtml(bv.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>' +
                '</details>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      );
    }

    main.innerHTML = (
      '<div class="section-header" style="margin-top:0;">' +
        '<div>' +
          '<span class="badge badge-blue" style="margin-bottom:6px;">Chứng chỉ Quốc tế Cisco ' + escapeHtml(data.examMeta.code) + '</span>' +
          '<h1 class="doc-title" style="margin:0;">Lộ trình CCNA 200-301 Thống nhất (Jeremy\'s IT Lab)</h1>' +
          '<div style="font-size:13.4px;color:var(--text-muted);margin-top:4px;">' + escapeHtml(data.examMeta.seriesTitle || '') + ' • ' + escapeHtml(data.examMeta.duration) + (data.examMeta.playlistUrl ? ' • <a href="' + escapeHtml(data.examMeta.playlistUrl) + '" target="_blank" rel="noopener noreferrer">Full Playlist YouTube</a>' : '') + '</div>' +
        '</div>' +
        '<div style="min-width:210px;">' +
          '<div style="font-size:12.5px;font-weight:600;color:var(--text-secondary);margin-bottom:4px;">Tiến độ CCNA: ' + doneCount + '/' + allCcna.length + ' bài (' + pct + '%)</div>' +
          '<div class="progress-track"><div class="progress-fill green" style="width:' + pct + '%;"></div></div>' +
        '</div>' +
      '</div>' +

      '<div class="ccna-domain-grid">' + domainCardsHtml + '</div>' +

      '<div class="ccna-studio-stage">' +
        '<div class="ccna-studio-player card card-compact">' +
          '<div class="doc-meta-top">' +
            '<span class="badge badge-blue">' + escapeHtml(cur.dayLabel || ('Bài ' + cur.order)) + ' • ' + escapeHtml(cur.domainLabel) + '</span>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a href="https://www.youtube.com/watch?v=' + escapeHtml(cur.youtubeId) + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Mở trên YouTube ' + ICONS.ext + '</a>' +
              '<button type="button" id="toggle-ccna-done-btn" class="btn btn-sm ' + (isCurDone ? 'btn-success' : 'btn-primary') + '">' +
                (isCurDone ? '✓ Đã hoàn thành (+40 XP)' : 'Đánh dấu đã học (+40 XP)') +
              '</button>' +
            '</div>' +
          '</div>' +
          '<h2 style="margin:6px 0 6px;font-size:21px;">' + escapeHtml(cur.dayLabel || ('Bài ' + cur.order)) + ': ' + escapeHtml(cur.title) + '</h2>' +
          '<div style="font-size:13.4px;color:var(--text-muted);margin-bottom:8px;">Kênh YouTube: <strong>' + escapeHtml(cur.creator) + '</strong> — ' + escapeHtml(cur.videoTitle) + ' (' + escapeHtml(cur.durationHint) + ')</div>' +
          '<p style="margin:0 0 14px;color:var(--text-secondary);font-size:14.4px;">' + escapeHtml(cur.summary) + '</p>' +
          '<div class="yt-embed-wrap" style="margin:0;">' +
            '<iframe src="https://www.youtube.com/embed/' + escapeHtml(cur.youtubeId) + '?rel=0" title="' + escapeHtml(cur.videoTitle) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>' +
          '</div>' +
        '</div>' +

        '<aside class="ccna-studio-playlist card card-compact">' +
          '<div class="ccna-playlist-head">' +
            '<span>DANH SÁCH BÀI GIẢNG</span>' +
            '<span class="badge badge-teal">' + filtered.length + ' tập</span>' +
          '</div>' +
          '<div class="ccna-lesson-strip">' + lessonPillsHtml + '</div>' +
        '</aside>' +
      '</div>' +

      '<article class="doc-container" style="max-width:960px;margin-top:20px;">' +

        '<div class="section-header" style="margin-top:8px;"><h3 class="section-title">1. Tổng hợp Lý thuyết Trọng tâm CCNA</h3></div>' +
        theoryHtml +
        (cur.cliCommands && cur.cliCommands.length ? renderCLIBlock(cur.cliCommands, 'Câu lệnh Cisco IOS trọng tâm') : '') +
        (cur.examTips && cur.examTips.length ? (
          '<div class="objectives-box" style="margin-top:14px;">' +
            '<h4>Mẹo &amp; Bẫy hay gặp trong đề thi CCNA 200-301</h4>' +
            '<ul>' + cur.examTips.map(function (tip) { return '<li>' + escapeHtml(tip) + '</li>'; }).join('') + '</ul>' +
          '</div>'
        ) : '') +

        '<div class="section-header" style="margin-top:22px;"><h3 class="section-title">2. Bài tập Thực hành &amp; Trắc nghiệm Kiểm tra</h3></div>' +
        exercisesHtml +

        '<div class="quiz-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
            '<h4 style="margin:0;font-size:16px;">Trắc nghiệm Ôn thi CCNA (' + cur.quiz.length + ' câu)</h4>' +
            (savedQuiz ? '<span class="badge badge-green">Điểm cao nhất: ' + savedQuiz.bestScore + '/' + savedQuiz.total + '</span>' : '') +
          '</div>' +
          quizQuestionsHtml +
          '<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">' +
            '<button type="button" id="ccna-grade-quiz-btn" class="btn btn-primary btn-sm">Chấm điểm Trắc nghiệm</button>' +
            '<button type="button" id="ccna-reset-quiz-btn" class="btn btn-secondary btn-sm">Làm lại</button>' +
          '</div>' +
        '</div>' +

        '<div class="player-action-bar">' +
          (prevCcna ? '<button type="button" class="btn btn-secondary" data-ccnajump="' + escapeHtml(prevCcna.id) + '">← Bài trước: ' + escapeHtml(prevCcna.dayLabel + ' — ' + prevCcna.title) + '</button>' : '<span></span>') +
          (nextCcna ? '<button type="button" class="btn btn-primary" data-ccnajump="' + escapeHtml(nextCcna.id) + '">Bài tiếp theo: ' + escapeHtml(nextCcna.dayLabel + ' — ' + nextCcna.title) + ' →</button>' : '<a href="#/tools/ios-cli" class="btn btn-primary">Luyện tập Cisco IOS Simulator →</a>') +
        '</div>' +

        bonusVideosHtml +
      '</article>'
    );

    bindCopyButtons(main);

    main.querySelectorAll('[data-ccnadom]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        viewState.ccnaDomainFilter = btn.getAttribute('data-ccnadom');
        renderCcnaPage(main);
      });
    });

    main.querySelectorAll('[data-ccnaid], [data-ccnajump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextId = btn.getAttribute('data-ccnaid') || btn.getAttribute('data-ccnajump');
        viewState.activeCcnaId = nextId;
        location.hash = '#/ccna/' + nextId;
      });
    });

    var doneBtn = main.querySelector('#toggle-ccna-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var nowDone = State.toggleCcnaDone(cur.id);
        showToast(nowDone ? 'Đã hoàn thành bài CCNA (+40 XP)!' : 'Đã bỏ đánh dấu hoàn thành.');
        renderCcnaPage(main, cur.id);
      });
    }

    main.querySelectorAll('input[type="radio"][name^="ccna-q-"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!viewState.ccnaQuizSelection[cur.id]) viewState.ccnaQuizSelection[cur.id] = {};
        var qIndex = Number(radio.name.replace('ccna-q-', ''));
        viewState.ccnaQuizSelection[cur.id][qIndex] = Number(radio.value);
      });
    });

    var gradeBtn = main.querySelector('#ccna-grade-quiz-btn');
    if (gradeBtn) {
      gradeBtn.addEventListener('click', function () {
        if (!viewState.ccnaQuizSelection[cur.id]) viewState.ccnaQuizSelection[cur.id] = {};
        var sel = viewState.ccnaQuizSelection[cur.id];
        var score = 0;
        cur.quiz.forEach(function (q, qIdx) {
          if (sel[qIdx] === q.answer) score += 1;
        });
        sel._submitted = true;
        State.saveCcnaQuizScore(cur.id, score, cur.quiz.length);
        showToast('Kết quả CCNA Quiz: ' + score + '/' + cur.quiz.length + ' câu đúng!');
        renderCcnaPage(main, cur.id);
      });
    }

    var resetQuizBtn = main.querySelector('#ccna-reset-quiz-btn');
    if (resetQuizBtn) {
      resetQuizBtn.addEventListener('click', function () {
        viewState.ccnaQuizSelection[cur.id] = {};
        renderCcnaPage(main, cur.id);
      });
    }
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
  // View 7: Deploy Static Web (GitHub Pages / Vercel)
  // ============================================================================
  function renderDeployPage(main) {
    var gitCmds = [
      { cmd: 'cd "d:\\DELL\\Documents\\Random projects\\uet-neteng-roadmap"', desc: 'Mở Terminal tại thư mục dự án' },
      { cmd: 'git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/uet-neteng-roadmap.git', desc: 'Liên kết với Repository trống trên GitHub' },
      { cmd: 'git push -u origin main', desc: 'Đẩy toàn bộ mã nguồn App lên GitHub!' }
    ];

    main.innerHTML = (
      '<div class="doc-container">' +
        '<div class="section-header" style="margin-top:0;"><h1 class="doc-title" style="margin:0;">Deploy Web (GitHub Pages / Vercel)</h1></div>' +
        '<div class="beginner-bridge" style="margin-top:0;">' +
          '<strong>Kiến trúc Static Web sẵn sàng 100%:</strong> App hoạt động ngay trên trình duyệt với <code>.nojekyll</code>, GitHub Actions, <code>vercel.json</code> và hệ thống tài khoản tự động lưu tiến trình.' +
        '</div>' +

        '<div class="card" style="margin-bottom:18px;">' +
          '<h3 style="margin-top:0;font-size:17px;">Đẩy lên GitHub &amp; Bật GitHub Pages / Vercel</h3>' +
          renderCLIBlock(gitCmds, 'Push GitHub Repo') +
          '<div class="grid-2" style="margin-top:14px;">' +
            '<div class="card card-compact"><span class="badge">GitHub Pages</span><p style="font-size:13.5px;color:var(--text-secondary);margin:8px 0 0;">Vào <strong>Settings → Pages → Source: GitHub Actions</strong> (hoặc branch <code>main</code>). Link web sẵn sàng sau 30 giây.</p></div>' +
            '<div class="card card-compact"><span class="badge">Vercel / Netlify</span><p style="font-size:13.5px;color:var(--text-secondary);margin:8px 0 0;">Import repository từ GitHub và nhấn <strong>Deploy</strong> (không cần Build Command, giữ nguyên thư mục gốc).</p></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
    bindCopyButtons(main);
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
        if ((l.title + ' ' + l.subtitle).toLowerCase().indexOf(q) !== -1) {
          results.push({ type: 'Bài ' + l.order, title: l.title, sub: l.subtitle, hash: '#/lesson/' + l.id });
        }
      });
      AllLabs.forEach(function (lab) {
        if ((lab.title + ' ' + lab.subtitle).toLowerCase().indexOf(q) !== -1) {
          results.push({ type: 'Lab ' + lab.order, title: lab.title, sub: lab.subtitle, hash: '#/lab/' + lab.id });
        }
      });
      ((CcnaData && CcnaData.lessons) || []).forEach(function (cl) {
        if ((cl.title + ' ' + cl.creator + ' ' + cl.summary + ' ' + cl.domainLabel).toLowerCase().indexOf(q) !== -1) {
          results.push({ type: 'CCNA ' + cl.order, title: cl.title, sub: cl.creator + ' • ' + cl.domainLabel, hash: '#/ccna/' + cl.id });
        }
      });
      Cheatsheet.forEach(function (c) {
        if ((c.cmd + ' ' + c.desc).toLowerCase().indexOf(q) !== -1) {
          results.push({ type: 'Lệnh IOS', title: c.cmd, sub: c.desc, hash: '#/tools/cheatsheet' });
        }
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
          if (target === '#/tools/cheatsheet') viewState.cheatQuery = query;
          location.hash = target;
          dropdown.classList.remove('open');
        });
      });
    }

    input.addEventListener('input', function () { buildResults(input.value); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search-box-wrap')) dropdown.classList.remove('open'); });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.focus();
        input.select();
      } else if (e.key === 'Escape' && document.activeElement === input) {
        dropdown.classList.remove('open');
        input.blur();
      }
    });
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
    else if (section === 'ccna') renderCcnaPage(main, param);
    else if (section === 'uet-cn8') { location.hash = '#/dashboard'; return; }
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
    CcnaData = window.NetEng.CcnaData;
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
