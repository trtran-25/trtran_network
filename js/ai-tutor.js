/**
 * trtran NetEngineer — AI Network Tutor Widget (window.NetEng.AITutor)
 * Classic zero-build IIFE module. Reads deep page/lesson/lab/CCNA/tool context
 * and communicates with Cloudflare Pages Function POST /api/chat (Gemini 4 cascade),
 * with automatic offline keyword & subnet-calculation fallback on file:// or offline mode.
 */
(function () {
  'use strict';

  window.NetEng = window.NetEng || {};

  const API_ENDPOINT = '/api/chat';
  const STORAGE_KEY_HISTORY = 'neteng_ai_history_v1';

  const SEND_ICON_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
  const STOP_ICON_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2.5"/></svg>';

  const uiState = {
    isOpen: false,
    isLoading: false,
    lastModel: 'gemini-4-hydrogen',
    history: [], // [{ role: 'user'|'model', text: string, model?: string }]
    domReady: false,
    abortController: null,
    requestId: 0,
    lastContextSig: '',
  };

  function getApp() {
    return window.NetEng && window.NetEng.App ? window.NetEng.App : null;
  }

  function escapeHtml(str) {
    const app = getApp();
    if (app && typeof app.escapeHtml === 'function') {
      return app.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function notify(msg, type) {
    const app = getApp();
    if (app && typeof app.showToast === 'function') {
      app.showToast(msg, type);
    }
  }

  function parseRoute() {
    const raw = (window.location.hash || '#/dashboard').replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    return {
      hash: window.location.hash || '#/dashboard',
      page: parts[0] || 'dashboard',
      param: parts[1] || '',
    };
  }

  function getAllPhases() {
    const NE = window.NetEng || {};
    return [NE.Phase1, NE.Phase2, NE.Phase3, NE.Phase4].filter(Boolean);
  }

  function getAllLabs() {
    const NE = window.NetEng || {};
    return [].concat(NE.LabsPart1 || [], NE.LabsPart2 || []);
  }

  function getVisibleViewSnapshot(maxLen) {
    const root = document.getElementById('app-main');
    if (!root) return '';
    const text = (root.innerText || root.textContent || '')
      .replace(/\s+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
    return text.length > maxLen ? text.slice(0, maxLen) + '…' : text;
  }

  /**
   * Builds a compact map of all lessons, labs, CCNA videos and tools
   * so Gemini can navigate students cleanly using exact #/... hashes.
   */
  function buildSiteMap() {
    const NE = window.NetEng || {};
    const phases = getAllPhases().map((p) => ({
      id: p.id,
      title: p.title,
      lessons: (p.lessons || []).map((l) => ({
        id: l.id,
        title: l.title,
        route: '#/lesson/' + l.id,
      })),
    }));

    const labs = getAllLabs().map((lab) => ({
      id: lab.id,
      title: lab.title,
      difficulty: lab.difficulty,
      route: '#/lab/' + lab.id,
    }));

    const ccnaLessons = ((NE.CcnaData && NE.CcnaData.lessons) || []).map((c) => ({
      id: c.id,
      day: c.dayLabel,
      title: c.title,
      route: '#/ccna/' + c.id,
    }));

    return {
      tools: [
        { name: 'Subnet Calculator & Practice', route: '#/tools/subnet' },
        { name: 'Cisco IOS CLI Sandbox', route: '#/tools/ios-cli' },
        { name: 'CLI Cheatsheet', route: '#/tools/cheatsheet' },
        { name: 'Thư viện giáo trình & RFC', route: '#/sources' },
      ],
      phases,
      labs,
      ccna: ccnaLessons,
    };
  }

  /**
   * Collects deep context for the active page: active lesson/lab/CCNA content,
   * user progress, checked lab steps, user notes, and live tool inputs/terminal output.
   */
  function collectPageContext() {
    const route = parseRoute();
    const fallbackCtx = {
      route: route.hash,
      page: route.page,
      param: route.param,
      badgeLabel: 'Tổng quan lộ trình',
      progress: null,
      visibleSnapshot: '',
    };

    try {
      const NE = window.NetEng || {};
      const State = NE.State;
      const phases = getAllPhases();
      const labs = getAllLabs();
      const totalLessons = phases.reduce((acc, p) => acc + (p.lessons ? p.lessons.length : 0), 0);
      const stats = State ? State.getStats(totalLessons, labs.length) : null;

      const ctx = {
        route: route.hash,
        page: route.page,
        param: route.param,
        badgeLabel: 'Tổng quan lộ trình',
        progress: stats
          ? {
              completedLessons: stats.lessonsDone + '/' + stats.totalLessons,
              completedLabs: stats.labsDone + '/' + stats.totalLabs,
              ccnaCompleted: stats.ccnaDone,
              rank: stats.rankTitle,
              xp: stats.xp,
            }
          : null,
      };

      if (route.page === 'lesson' && route.param) {
        let foundLesson = null;
        let foundPhase = null;
        for (const p of phases) {
          const hit = (p.lessons || []).find((l) => l.id === route.param);
          if (hit) {
            foundLesson = hit;
            foundPhase = p;
            break;
          }
        }
        if (foundLesson) {
          ctx.badgeLabel = 'Bài học • ' + foundLesson.title;
          ctx.lesson = {
            id: foundLesson.id,
            phase: foundPhase ? foundPhase.title : '',
            title: foundLesson.title,
            subtitle: foundLesson.subtitle,
            completed: State ? State.isLessonComplete(foundLesson.id) : false,
            objectives: foundLesson.objectives || [],
            quickTerms: (foundLesson.quickTerms || []).slice(0, 8),
            headings: (foundLesson.sections || []).map((s) => s.heading),
            commonMistakes: foundLesson.commonMistakes || [],
            takeaway: foundLesson.takeaway || '',
            userNote: State ? State.getNote(foundLesson.id) : '',
          };
        }
      } else if (route.page === 'lab' && route.param) {
        const lab = labs.find((item) => item.id === route.param);
        if (lab) {
          const rawChecked = State ? State.getLabCheckedSteps(lab.id) : {};
          const checkedIds = Array.isArray(rawChecked)
            ? rawChecked
            : Object.keys(rawChecked || {}).filter((k) => Boolean(rawChecked[k]));
          const totalSteps = (lab.steps || []).length;
          ctx.badgeLabel = 'Lab PT • ' + lab.title + ' (' + checkedIds.length + '/' + totalSteps + ')';
          ctx.lab = {
            id: lab.id,
            title: lab.title,
            difficulty: lab.difficulty,
            subtitle: lab.subtitle,
            objectives: lab.objectives || [],
            devices: lab.devices || [],
            ipTable: lab.ipTable || [],
            checkedSteps: checkedIds,
            steps: (lab.steps || []).map((st, idx) => ({
              stepNumber: idx + 1,
              id: st.id,
              title: st.title,
              done: checkedIds.includes(st.id),
              commands: st.commands || [],
            })),
            verification: lab.verification || [],
            troubleshooting: lab.troubleshooting || [],
            userNote: State ? State.getNote(lab.id) : '',
          };
        }
      } else if (route.page === 'ccna') {
        const ccnaLessons = (NE.CcnaData && NE.CcnaData.lessons) || [];
        const activePillEl = document.querySelector('.ccna-lesson-pill.active[data-ccnaid]');
        const activeId =
          route.param ||
          (activePillEl ? activePillEl.getAttribute('data-ccnaid') : '') ||
          (ccnaLessons[0] && ccnaLessons[0].id);
        const item = ccnaLessons.find((c) => c.id === activeId);
        if (item) {
          ctx.badgeLabel = 'CCNA • ' + item.dayLabel + ' - ' + item.title;
          ctx.ccna = {
            id: item.id,
            dayLabel: item.dayLabel,
            domainLabel: item.domainLabel,
            title: item.title,
            creator: item.creator,
            completed: State ? State.isCcnaDone(item.id) : false,
            summary: item.summary,
            theoryHeadings: (item.theoryBlocks || []).map((b) => b.heading),
            cliCommands: (item.cliCommands || []).slice(0, 10),
            examTips: item.examTips || [],
            exercisesCount: (item.exercises || []).length,
          };
        } else {
          ctx.badgeLabel = 'Chứng chỉ CCNA 200-301';
        }
      } else if (route.page === 'tools') {
        const sub = route.param || 'subnet';
        if (sub === 'ios-cli') {
          ctx.badgeLabel = 'Công cụ • Cisco IOS CLI Sandbox';
          const screenEl = document.getElementById('ios-screen') || document.querySelector('.ios-screen');
          const inputEl = document.getElementById('ios-input');
          const promptEl = document.getElementById('ios-prompt');
          const activeDevEl = document.querySelector('[data-dev].btn-primary');
          ctx.tool = {
            name: 'Cisco IOS CLI Sandbox',
            selectedDevice: activeDevEl ? activeDevEl.textContent.trim() : '',
            prompt: promptEl ? promptEl.textContent.trim() : '',
            pendingCommand: inputEl ? inputEl.value : '',
            terminalOutputTail: screenEl ? screenEl.innerText.slice(-1600) : '',
          };
        } else if (sub === 'cheatsheet') {
          ctx.badgeLabel = 'Công cụ • CLI Cheatsheet';
          const searchEl = document.getElementById('cheat-search-input');
          ctx.tool = {
            name: 'Cisco IOS CLI Cheatsheet',
            filterQuery: searchEl ? searchEl.value : '',
          };
        } else {
          ctx.badgeLabel = 'Công cụ • Subnet & VLSM Trainer';
          const ipEl = document.getElementById('subnet-ip-input');
          const prefixEl = document.getElementById('subnet-prefix-select');
          const mountEl = document.getElementById('tool-mount');
          ctx.tool = {
            name: 'Subnet Calculator & Practice',
            currentIp: ipEl ? ipEl.value : '',
            currentPrefix: prefixEl ? prefixEl.value : '',
            toolSnapshot: mountEl ? mountEl.innerText.slice(0, 900) : '',
          };
        }
      } else if (route.page === 'sources') {
        ctx.badgeLabel = 'Thư viện giáo trình & RFC';
      } else {
        ctx.badgeLabel = 'Dashboard tổng quan';
      }

      ctx.visibleSnapshot = getVisibleViewSnapshot(1500);
      return ctx;
    } catch (err) {
      fallbackCtx.visibleSnapshot = getVisibleViewSnapshot(800);
      fallbackCtx.contextError = err && err.message ? err.message : 'context_error';
      return fallbackCtx;
    }
  }

  function getQuickPrompts(ctx) {
    if (ctx.page === 'lesson' && ctx.lesson) {
      return [
        {
          label: 'Tóm tắt trọng tâm bài này',
          prompt: 'Hãy tóm tắt ngắn gọn 3 ý cốt lõi nhất của bài "' + ctx.lesson.title + '" và lỗi hay gặp.',
        },
        {
          label: 'Giải thích ví dụ thực tế',
          prompt: 'Cho mình 1 tình huống thực tế doanh nghiệp áp dụng kiến thức bài "' + ctx.lesson.title + '" kèm lệnh Cisco IOS minh họa.',
        },
        {
          label: 'Kiểm tra nhanh 2 câu',
          prompt: 'Ra giúp mình 2 câu hỏi trắc nghiệm kiểm tra nhanh về bài "' + ctx.lesson.title + '" (đừng lộ đáp án ngay).',
        },
      ];
    }

    if (ctx.page === 'lab' && ctx.lab) {
      return [
        {
          label: 'Hướng dẫn bước tiếp theo',
          prompt: 'Mình đang làm lab "' + ctx.lab.title + '". Hãy chỉ rõ bước tiếp theo chưa hoàn thành và giải thích ý nghĩa từng dòng lệnh.',
        },
        {
          label: 'Cách kiểm tra & debug lab',
          prompt: 'Trong lab "' + ctx.lab.title + '", nếu ping không thông thì dùng các lệnh show nào để tìm lỗi nhanh nhất?',
        },
        {
          label: 'Giải thích bảng IP & Topology',
          prompt: 'Giải thích quy hoạch IP và vai trò các thiết bị trong lab "' + ctx.lab.title + '".',
        },
      ];
    }

    if (ctx.page === 'ccna' && ctx.ccna) {
      return [
        {
          label: 'Mẹo thi CCNA 200-301 bài này',
          prompt: 'Bài "' + ctx.ccna.dayLabel + ': ' + ctx.ccna.title + '" hay ra bẫy gì trong đề thi Cisco CCNA 200-301?',
        },
        {
          label: 'Giải thích CLI trong video',
          prompt: 'Giải thích chi tiết các lệnh Cisco IOS quan trọng trong bài "' + ctx.ccna.title + '".',
        },
        {
          label: 'Cho bài tập thực hành thêm',
          prompt: 'Cho mình 1 bài tập tình huống sát đề CCNA 200-301 về chủ đề "' + ctx.ccna.title + '".',
        },
      ];
    }

    if (ctx.page === 'tools' && ctx.param === 'ios-cli') {
      return [
        {
          label: 'Debug output terminal đang mở',
          prompt: 'Hãy xem output CLI trong IOS Sandbox của mình hiện tại và chỉ ra trạng thái hoặc bước cấu hình tiếp theo.',
        },
        {
          label: 'Cấu hình OSPF mẫu cho Router',
          prompt: 'Cho mình bộ lệnh cấu hình OSPF Area 0 cơ bản trên Cisco IOS kèm lệnh verify.',
        },
        {
          label: 'Gỡ lỗi trunking VLAN',
          prompt: 'Switch báo mismatch Native VLAN hoặc không qua trunk thì kiểm tra bằng lệnh gì?',
        },
      ];
    }

    if (ctx.page === 'tools') {
      return [
        {
          label: 'Tính nhẩm Subnet siêu tốc',
          prompt: 'Chỉ mình mẹo tính nhẩm Block Size, Network ID và Broadcast chỉ trong 10 giây cho /25 đến /30.',
        },
        {
          label: 'Giải thích dải IP đang nhập',
          prompt: 'Phân tích giúp mình địa chỉ IP và CIDR đang hiển thị trên Subnet Calculator hiện tại.',
        },
        {
          label: 'Bài tập chia VLSM mẫu',
          prompt: 'Cho mình 1 bài tập chia VLSM 3 phòng ban (50, 20, 2 host) từ 192.168.10.0/24 và giải từng bước.',
        },
      ];
    }

    return [
      {
        label: 'Gợi ý bài nên học tiếp',
        prompt: 'Dựa vào tiến độ hiện tại của mình trên web, mình nên học bài hoặc làm lab nào tiếp theo?',
      },
      {
        label: 'Tính Subnet /26 từ 192.168.1.0',
        prompt: 'Tính chi tiết Network ID, Broadcast và Host khả dụng của 192.168.1.0/26.',
      },
      {
        label: 'So sánh Switch Layer 2 & Router',
        prompt: 'Phân biệt ngắn gọn cơ chế chuyển tiếp gói tin của Switch (MAC table) và Router (Routing table).',
      },
    ];
  }

  /**
   * Formats AI reply text safely: escapes HTML first, then converts fenced code blocks,
   * inline code, bold text, lists, and internal #/... route links into rich DOM HTML.
   */
  function formatMessageHtml(rawText) {
    const raw = String(rawText || '');
    const segments = [];
    const fenceRegex = /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g;
    let lastIdx = 0;
    let match;

    while ((match = fenceRegex.exec(raw)) !== null) {
      if (match.index > lastIdx) {
        segments.push({ type: 'text', content: raw.slice(lastIdx, match.index) });
      }
      segments.push({
        type: 'code',
        lang: match[1] || 'cli',
        content: match[2].replace(/\n$/, ''),
      });
      lastIdx = fenceRegex.lastIndex;
    }

    if (lastIdx < raw.length) {
      segments.push({ type: 'text', content: raw.slice(lastIdx) });
    }

    return segments
      .map((seg) => {
        if (seg.type === 'code') {
          const safeCode = escapeHtml(seg.content);
          const safeLang = escapeHtml(seg.lang || 'cli');
          return (
            '<div class="ai-code-wrap">' +
            '<div class="ai-code-head">' +
            '<span>' + safeLang + '</span>' +
            '<button type="button" class="ai-copy-btn" data-copy-code="' +
            escapeHtml(seg.content) +
            '">Copy</button>' +
            '</div>' +
            '<pre class="ai-code-block"><code>' +
            safeCode +
            '</code></pre>' +
            '</div>'
          );
        }

        let html = escapeHtml(seg.content);
        // Inline code
        html = html.replace(/`([^`\n]+)`/g, '<code class="ai-inline-code">$1</code>');
        // Bold
        html = html.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
        // Headings ### / ##
        html = html.replace(/^#{2,4}\s+(.+)$/gm, '<div class="ai-subhead">$1</div>');
        // Internal navigation routes (#/lesson/..., #/lab/..., #/ccna/..., #/tools/..., #/sources)
        html = html.replace(
          /(#\/(?:lesson|lab|ccna|tools|sources|dashboard)(?:\/[a-zA-Z0-9_-]+)?)/g,
          '<a href="$1" class="ai-route-link">$1</a>'
        );
        // Line breaks
        html = html.replace(/\n/g, '<br>');
        return html;
      })
      .join('');
  }

  /**
   * Local subnet math + glossary + cheatsheet offline fallback when running on file://
   * or when the Cloudflare Pages endpoint is unreachable.
   */
  function computeSubnetQuickly(ipStr, cidr) {
    const parts = ipStr.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => isNaN(n) || n < 0 || n > 255) || cidr < 0 || cidr > 32) {
      return null;
    }
    const ipInt =
      (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + (parts[3] >>> 0)) >>> 0;
    const maskInt = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | (~maskInt >>> 0)) >>> 0;
    const toIp = (v) => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255].join('.');
    const total = Math.pow(2, 32 - cidr);
    const usable = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.max(0, total - 2);
    return {
      input: ipStr + '/' + cidr,
      mask: toIp(maskInt),
      network: toIp(netInt),
      broadcast: toIp(bcastInt),
      firstHost: cidr >= 31 ? toIp(netInt) : toIp((netInt + 1) >>> 0),
      lastHost: cidr >= 31 ? toIp(bcastInt) : toIp((bcastInt - 1) >>> 0),
      usable,
    };
  }

  function offlineFallback(userMsg, ctx) {
    const NE = window.NetEng || {};
    const lower = userMsg.toLowerCase();

    // 1. Check inline IPv4/CIDR calculation request
    const cidrMatch = userMsg.match(/\b(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})\b/);
    if (cidrMatch) {
      const calc = computeSubnetQuickly(cidrMatch[1], Number(cidrMatch[2]));
      if (calc) {
        return [
          '**[Chế độ Offline — Tính toán Subnet trực tiếp]**',
          '',
          'Kết quả cho `' + calc.input + '`:',
          '- **Subnet Mask:** `' + calc.mask + '`',
          '- **Network ID:** `' + calc.network + '`',
          '- **Dải Host khả dụng:** `' + calc.firstHost + '` → `' + calc.lastHost + '` (**' + calc.usable + '** host)',
          '- **Broadcast IP:** `' + calc.broadcast + '`',
          '',
          'Mở công cụ chia chi tiết tại #/tools/subnet.',
        ].join('\n');
      }
    }

    // 2. Match CLI Cheatsheet
    const cheats = NE.CLICheatsheet || [];
    const matchedCmds = cheats
      .filter((c) => lower.includes(c.cmd.toLowerCase().split(' ')[0]) || lower.includes(c.category.toLowerCase()))
      .slice(0, 3);

    // 3. Match Glossary
    const glossary = NE.Glossary || [];
    const matchedTerms = glossary
      .filter((g) => lower.includes(g.term.toLowerCase().split(' ')[0]))
      .slice(0, 2);

    const lines = [
      'Hiện tại bạn đang chạy ở chế độ cục bộ hoặc mất kết nối tới `/api/chat` (Gemini Cloud), nên mình đang dùng **bộ tra cứu Offline tích hợp** trên `' +
        ctx.badgeLabel +
        '`:',
    ];

    if (matchedTerms.length) {
      lines.push('');
      lines.push('**Thuật ngữ liên quan:**');
      matchedTerms.forEach((t) => lines.push('- **' + t.term + '**: ' + t.def));
    }

    if (matchedCmds.length) {
      lines.push('');
      lines.push('**Lệnh Cisco IOS gợi ý:**');
      lines.push('```ios\n' + matchedCmds.map((c) => c.cmd + '   ! ' + c.desc).join('\n') + '\n```');
    }

    if (!matchedTerms.length && !matchedCmds.length) {
      lines.push('');
      lines.push(
        'Để AI Gemini 4 trả lời sâu các bài gỡ lỗi Packet Tracer và câu hỏi tự do, hãy mở bản web chính thức trên **https://trtran.pages.dev** (nơi có Cloudflare Pages Function `/api/chat`).'
      );
      lines.push('Bạn cũng có thể gõ thử IP/CIDR (ví dụ `192.168.10.0/26`) để mình tính Subnet ngay kể cả khi mất mạng!');
    }

    return lines.join('\n');
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        uiState.history = parsed.slice(-16);
      }
    } catch {
      uiState.history = [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(uiState.history.slice(-16)));
    } catch {
      // ignore storage quota errors
    }
  }

  function renderPanelShell() {
    if (document.getElementById('ai-tutor-fab')) return;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'ai-tutor-fab';
    fab.className = 'ai-fab';
    fab.setAttribute('aria-label', 'Mở trợ lý AI Network Tutor');
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/>' +
      '<path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"/>' +
      '</svg>' +
      '<span class="ai-fab-label">AI Tutor</span>';

    const panel = document.createElement('aside');
    panel.id = 'ai-tutor-panel';
    panel.className = 'ai-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'trtran AI Network Tutor');
    panel.hidden = true;

    panel.innerHTML = [
      '<div class="ai-header">',
      '  <div class="ai-header-title">',
      '    <span class="ai-dot" aria-hidden="true"></span>',
      '    <div>',
      '      <div class="ai-name">trtran AI Tutor</div>',
      '      <div class="ai-model-sub" id="ai-model-badge">Gemini 4 • Context-Aware</div>',
      '    </div>',
      '  </div>',
      '  <div class="ai-header-actions">',
      '    <button type="button" id="ai-reset-btn" class="ai-icon-btn" title="Xóa đoạn chat" aria-label="Xóa đoạn chat">',
      '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>',
      '    </button>',
      '    <button type="button" id="ai-close-btn" class="ai-icon-btn" title="Đóng" aria-label="Đóng">',
      '      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      '    </button>',
      '  </div>',
      '</div>',
      '<div class="ai-context-bar" id="ai-context-bar">Đang đọc ngữ cảnh trang…</div>',
      '<div class="ai-messages" id="ai-messages"></div>',
      '<div class="ai-quick-chips" id="ai-quick-chips"></div>',
      '<form class="ai-input-bar" id="ai-chat-form">',
      '  <textarea id="ai-input" rows="1" placeholder="Hỏi bài học, subnet, hoặc dán lỗi Cisco IOS..." aria-label="Nhập câu hỏi cho AI Tutor"></textarea>',
      '  <button type="submit" id="ai-send-btn" class="ai-send-btn" aria-label="Gửi câu hỏi">',
      '    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
      '  </button>',
      '</form>',
    ].join('\n');

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    bindPanelEvents();
    uiState.domReady = true;
    refreshContextUi();
    renderMessages();
  }

  function syncSendButtonState() {
    const sendBtn = document.getElementById('ai-send-btn');
    if (!sendBtn) return;
    sendBtn.disabled = false;
    if (uiState.isLoading) {
      sendBtn.classList.add('is-stop');
      sendBtn.setAttribute('aria-label', 'Dừng phản hồi');
      sendBtn.title = 'Dừng phản hồi';
      sendBtn.innerHTML = STOP_ICON_SVG;
    } else {
      sendBtn.classList.remove('is-stop');
      sendBtn.setAttribute('aria-label', 'Gửi câu hỏi');
      sendBtn.title = 'Gửi câu hỏi';
      sendBtn.innerHTML = SEND_ICON_SVG;
    }
  }

  function abortActiveRequest() {
    uiState.requestId += 1;
    if (uiState.abortController) {
      try {
        uiState.abortController.abort();
      } catch {
        // ignore abort error
      }
      uiState.abortController = null;
    }
    uiState.isLoading = false;
    syncSendButtonState();
  }

  function refreshContextUi() {
    if (!uiState.domReady) return;
    const ctx = collectPageContext();
    const ctxBar = document.getElementById('ai-context-bar');
    const chipsBox = document.getElementById('ai-quick-chips');
    const modelBadge = document.getElementById('ai-model-badge');

    const modelLabel =
      window.location.protocol === 'file:'
        ? 'Offline Mode (mở bản web để dùng Gemini 4)'
        : 'Model: ' + uiState.lastModel;

    const prompts = getQuickPrompts(ctx);
    const sig = ctx.badgeLabel + '|' + modelLabel + '|' + prompts.map((p) => p.label).join(',');
    if (sig === uiState.lastContextSig) return;
    uiState.lastContextSig = sig;

    if (ctxBar) {
      ctxBar.innerHTML =
        '<span class="ai-ctx-tag">Context</span> ' +
        '<span class="ai-ctx-text">' +
        escapeHtml(ctx.badgeLabel) +
        '</span>';
    }

    if (modelBadge) {
      modelBadge.textContent = modelLabel;
    }

    if (chipsBox) {
      chipsBox.innerHTML = prompts
        .map(
          (p) =>
            '<button type="button" class="ai-chip" data-ai-prompt="' +
            escapeHtml(p.prompt) +
            '">' +
            escapeHtml(p.label) +
            '</button>'
        )
        .join('');
    }
  }

  function renderMessages() {
    const box = document.getElementById('ai-messages');
    if (!box) return;

    const ctx = collectPageContext();
    const welcomeHtml =
      '<div class="ai-msg ai-msg-bot">' +
      '<div class="ai-msg-bubble">' +
      formatMessageHtml(
        'Xin chào! Mình là **trtran AI Tutor**. Mình đang đọc trực tiếp ngữ cảnh `' +
          ctx.badgeLabel +
          '`.\n\nBạn có thể hỏi bất cứ vấn đề nào về bài học, nhờ giải **Subnet/VLSM**, hoặc dán cấu hình **Cisco IOS** bị lỗi để mình debug từng dòng!'
      ) +
      '</div>' +
      '</div>';

    const turnsHtml = uiState.history
      .map((turn) => {
        const isUser = turn.role === 'user';
        const meta =
          !isUser && turn.model
            ? '<div class="ai-msg-meta">' + escapeHtml(turn.model) + '</div>'
            : '';
        return (
          '<div class="ai-msg ' +
          (isUser ? 'ai-msg-user' : 'ai-msg-bot') +
          '">' +
          '<div class="ai-msg-bubble">' +
          (isUser ? escapeHtml(turn.text).replace(/\n/g, '<br>') : formatMessageHtml(turn.text)) +
          meta +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    const typingHtml = uiState.isLoading
      ? '<div class="ai-msg ai-msg-bot"><div class="ai-msg-bubble ai-typing"><span></span><span></span><span></span></div></div>'
      : '';

    box.innerHTML = welcomeHtml + turnsHtml + typingHtml;
    box.scrollTop = box.scrollHeight;
  }

  function togglePanel(forceOpen) {
    const panel = document.getElementById('ai-tutor-panel');
    const fab = document.getElementById('ai-tutor-fab');
    if (!panel || !fab) return;

    uiState.isOpen = typeof forceOpen === 'boolean' ? forceOpen : !uiState.isOpen;
    panel.hidden = !uiState.isOpen;
    panel.classList.toggle('open', uiState.isOpen);
    fab.classList.toggle('is-open', uiState.isOpen);
    fab.setAttribute('aria-expanded', String(uiState.isOpen));

    if (uiState.isOpen) {
      refreshContextUi();
      renderMessages();
      const input = document.getElementById('ai-input');
      if (input) {
        setTimeout(() => input.focus(), 60);
      }
    }
  }

  async function sendMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    if (uiState.isLoading) {
      abortActiveRequest();
    }

    const input = document.getElementById('ai-input');
    if (input) {
      input.value = '';
      input.style.height = 'auto';
    }

    let ctx;
    let siteMap;
    try {
      ctx = collectPageContext();
      siteMap = buildSiteMap();
    } catch {
      ctx = {
        route: window.location.hash || '#/dashboard',
        badgeLabel: 'Tổng quan lộ trình',
      };
      siteMap = {};
    }

    const historyToSend = uiState.history.slice(-10).map((t) => ({ role: t.role, text: t.text }));

    uiState.history.push({ role: 'user', text });
    uiState.isLoading = true;
    syncSendButtonState();
    saveHistory();
    renderMessages();

    const controller = new AbortController();
    uiState.abortController = controller;
    const myReqId = ++uiState.requestId;
    let timedOut = false;
    const clientTimer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 22000);

    try {
      if (window.location.protocol === 'file:') {
        throw new Error('local_file_mode');
      }

      const res = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historyToSend,
          pageContext: ctx,
          siteMap,
        }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));
      if (myReqId !== uiState.requestId) return;

      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'HTTP ' + res.status);
      }

      uiState.lastModel = data.model || 'gemini-4-hydrogen';
      uiState.history.push({
        role: 'model',
        text: data.reply,
        model: uiState.lastModel,
      });
    } catch (err) {
      if (myReqId !== uiState.requestId && !timedOut) {
        return;
      }
      const fallback = offlineFallback(text, ctx);
      const isExpectedOffline =
        err.message === 'local_file_mode' || err.name === 'TypeError' || /Failed to fetch/i.test(err.message);
      let replyText;
      if (timedOut) {
        replyText =
          '⚠️ **Kết nối Gemini phản hồi quá 22 giây (đã tự ngắt để tránh treo).** Bạn có thể gửi lại câu hỏi sau vài giây.\n\n' +
          fallback;
      } else if (isExpectedOffline) {
        replyText = fallback;
      } else {
        replyText = '⚠️ **Không gọi được Gemini lúc này:** ' + err.message + '\n\n' + fallback;
      }

      uiState.history.push({
        role: 'model',
        text: replyText,
        model: 'Offline Fallback',
      });
    } finally {
      clearTimeout(clientTimer);
      if (uiState.abortController === controller) {
        uiState.abortController = null;
      }
      if (myReqId === uiState.requestId) {
        uiState.isLoading = false;
        syncSendButtonState();
        saveHistory();
        refreshContextUi();
        renderMessages();
      }
    }
  }

  function bindPanelEvents() {
    const fab = document.getElementById('ai-tutor-fab');
    const closeBtn = document.getElementById('ai-close-btn');
    const resetBtn = document.getElementById('ai-reset-btn');
    const form = document.getElementById('ai-chat-form');
    const input = document.getElementById('ai-input');
    const sendBtn = document.getElementById('ai-send-btn');
    const panel = document.getElementById('ai-tutor-panel');

    if (fab) {
      fab.addEventListener('click', () => togglePanel());
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => togglePanel(false));
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        abortActiveRequest();
        uiState.history = [];
        uiState.lastContextSig = '';
        saveHistory();
        refreshContextUi();
        renderMessages();
        notify('Đã làm mới hội thoại AI Tutor.', 'success');
      });
    }

    if (sendBtn) {
      sendBtn.addEventListener('click', (e) => {
        if (uiState.isLoading) {
          e.preventDefault();
          abortActiveRequest();
          renderMessages();
          notify('Đã dừng yêu cầu AI.', 'info');
        }
      });
    }

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (uiState.isLoading && !input.value.trim()) {
          abortActiveRequest();
          renderMessages();
          notify('Đã dừng yêu cầu AI.', 'info');
          return;
        }
        sendMessage(input.value);
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMessage(input.value);
        }
      });

      input.addEventListener('input', () => {
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 120) + 'px';
      });
    }

    if (panel) {
      panel.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-ai-prompt]');
        if (chip) {
          sendMessage(chip.getAttribute('data-ai-prompt'));
          return;
        }

        const copyBtn = e.target.closest('[data-copy-code]');
        if (copyBtn) {
          const code = copyBtn.getAttribute('data-copy-code') || '';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(() => notify('Đã copy lệnh CLI!', 'success'));
          }
          return;
        }

        const routeLink = e.target.closest('a.ai-route-link');
        if (routeLink) {
          // Let hash change navigate naturally; on narrow mobile screens collapse sheet for readability
          if (window.innerWidth <= 680) {
            togglePanel(false);
          }
        }
      });
    }

    window.addEventListener('hashchange', () => {
      uiState.lastContextSig = '';
      setTimeout(refreshContextUi, 80);
    });

    const appMain = document.getElementById('app-main');
    if (appMain && typeof MutationObserver === 'function') {
      let ctxSyncTimer = null;
      const observer = new MutationObserver(() => {
        clearTimeout(ctxSyncTimer);
        ctxSyncTimer = setTimeout(refreshContextUi, 120);
      });
      observer.observe(appMain, { childList: true, subtree: true });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && uiState.isOpen) {
        togglePanel(false);
      }
    });
  }

  function init() {
    loadHistory();
    renderPanelShell();
  }

  window.NetEng.AITutor = {
    init,
    open: () => togglePanel(true),
    close: () => togglePanel(false),
    ask: (prompt) => {
      togglePanel(true);
      sendMessage(prompt);
    },
    collectPageContext,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
