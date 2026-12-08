/**
 * Cloudflare Pages Function: /api/chat
 * Context-aware AI Network Tutor backed by Google Gemini API
 * Cascade: gemini-4-hydrogen -> gemini-3.5-flash-lite -> gemini-2.5-flash
 */

const DEFAULT_MODEL_CASCADE = [
  'gemini-4-hydrogen',
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash',
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...CORS_HEADERS,
    },
  });
}

function clipText(value, maxLen = 4000) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return trimmed.length > maxLen ? `${trimmed.slice(0, maxLen)}…` : trimmed;
}

function buildSystemInstruction(pageContext, siteMap) {
  const ctxJson = JSON.stringify(pageContext || {}, null, 2).slice(0, 7500);
  const mapJson = JSON.stringify(siteMap || {}, null, 2).slice(0, 3500);

  return [
    'Bạn là **trtran AI Tutor** — Trợ giảng Kỹ sư Mạng & Giảng viên Cisco CCNA 200-301 tích hợp trực tiếp trên nền tảng học tập **trtran NetEngineer**.',
    '',
    '## Nguyên tắc trả lời & Giải quyết vấn đề',
    '1. **Hiểu ngữ cảnh trang hiện tại**: Luôn đọc kỹ `ACTIVE_PAGE_CONTEXT` bên dưới để biết chính xác học viên đang xem bài lý thuyết nào, lab Packet Tracer bước nào, video CCNA nào, hay đang dùng công cụ Subnet / IOS CLI Sandbox nào. Trả lời thẳng vào đúng bài/lệnh/bước học viên đang mở.',
    '2. **Giải bài tập kỹ thuật tận gốc**:',
    '   - Với **Subnetting / VLSM / IPv4 / IPv6**: Trình bày từng bước rõ ràng (xác định prefix, block size = 256 - octet, Network ID, dải Host khả dụng, Broadcast IP, Wildcard mask). Kiểm tra chéo số học trước khi kết luận.',
    '   - Với **Cisco IOS CLI & Packet Tracer troubleshooting**: Phân tích triệu chứng, giải thích nguyên nhân gốc (VLAN mismatch, trunk allowed, native VLAN, passive-interface, wildcard/area OSPF, NAT inside/outside, ACL implicit deny...), kèm đúng lệnh kiểm tra (`show ...`) và lệnh sửa cấu hình đặt trong block ```ios.',
    '   - Không bịa đặt thông số thiết bị hay kết quả không có trong `ACTIVE_PAGE_CONTEXT` hoặc câu hỏi của người dùng; nếu thiếu thông số (ví dụ chưa biết IP/mask/mode IOS), hãy nêu rõ giả định hoặc hỏi lại ngắn gọn 1–2 ý cần thiết.',
    '3. **Điều hướng thông minh**: Khi gợi ý học viên xem thêm bài học, bài lab hoặc video liên quan trên web, hãy dùng đúng route hash từ `SITE_MAP` (ví dụ `[OSPF](file-or-hash:#/lesson/p3-ospf)` -> thực tế trong web chỉ cần viết đường dẫn dạng `#/lesson/p3-ospf`, `#/lab/lab-05-ospf-multiarea`, `#/ccna/ccna-day-26`, `#/tools/subnet`, `#/tools/ios-cli`, `#/sources`) để giao diện tự biến thành link bấm được.',
    '4. **Phong cách**: Tiếng Việt tự nhiên, súc tích, thuật ngữ mạng giữ tiếng Anh chuẩn (VLAN, Trunk, 802.1Q, RSTP, OSPF, NAT, ACL, BGP...) kèm giải thích dễ hiểu cho người mới.',
    '',
    '## ACTIVE_PAGE_CONTEXT (Trạng thái trang người dùng đang mở)',
    '```json',
    ctxJson,
    '```',
    '',
    '## SITE_MAP (Bản đồ các học phần & công cụ trên web)',
    '```json',
    mapJson,
    '```',
  ].join('\n');
}

function buildContents(history, message) {
  const contents = [];
  if (Array.isArray(history)) {
    const recent = history.slice(-10);
    for (const turn of recent) {
      if (!turn || typeof turn.text !== 'string') continue;
      const text = clipText(turn.text, 3000);
      if (!text) continue;
      const role = turn.role === 'model' ? 'model' : 'user';
      contents.push({ role, parts: [{ text }] });
    }
  }
  contents.push({ role: 'user', parts: [{ text: message }] });
  return contents;
}

function buildModelCascade(preferredModel) {
  if (!preferredModel || typeof preferredModel !== 'string') {
    return DEFAULT_MODEL_CASCADE;
  }
  const clean = preferredModel.trim();
  if (!clean) return DEFAULT_MODEL_CASCADE;
  return [clean, ...DEFAULT_MODEL_CASCADE.filter((m) => m !== clean)];
}

function extractGeminiReply(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  return parts
    .filter((p) => p && !p.thought && typeof p.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost(context) {
  const apiKey = typeof context.env?.GEMINI_API_KEY === 'string'
    ? context.env.GEMINI_API_KEY.trim()
    : '';
  const hasProxy = Boolean(context.env?.GEMINI_PROXY || context.env?.GEMINI_PROXY_URL);
  if (!apiKey && !hasProxy) {
    return jsonResponse(
      {
        error: 'Chưa cấu hình biến bí mật GEMINI_API_KEY hoặc GEMINI_PROXY trên Cloudflare Pages.',
      },
      503
    );
  }

  let body;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ error: 'Dữ liệu JSON không hợp lệ.' }, 400);
  }

  const message = clipText(body?.message, 4000);
  if (!message) {
    return jsonResponse({ error: 'Vui lòng nhập nội dung câu hỏi.' }, 400);
  }

  const systemInstruction = buildSystemInstruction(body?.pageContext, body?.siteMap);
  const contents = buildContents(body?.history, message);
  const cascade = buildModelCascade(context.env?.GEMINI_MODEL);

  const payload = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents,
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 2048,
    },
  };

  const cascadeTried = [];
  let lastError = '';

  for (const model of cascade) {
    const modelTimeoutMs = model === 'gemini-4-hydrogen' ? 6500 : 9500;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort('timeout'), modelTimeoutMs + 1000);

    try {
      let res;
      if (context.env?.GEMINI_PROXY) {
        res = await context.env.GEMINI_PROXY.fetch('https://gemini-proxy.internal/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, payload, timeoutMs: modelTimeoutMs }),
          signal: controller.signal,
        });
      } else if (context.env?.GEMINI_PROXY_URL) {
        const headers = { 'Content-Type': 'application/json' };
        if (context.env.PROXY_AUTH_TOKEN) {
          headers.Authorization = `Bearer ${context.env.PROXY_AUTH_TOKEN}`;
        }
        res = await fetch(context.env.GEMINI_PROXY_URL, {
          method: 'POST',
          headers,
          body: JSON.stringify({ model, payload, timeoutMs: modelTimeoutMs }),
          signal: controller.signal,
        });
      } else {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent`;

        res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      }

      const colo = res.headers.get('X-Worker-Colo') || undefined;

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        let upstreamMsg = errText.slice(0, 260);
        try {
          const parsedErr = JSON.parse(errText);
          if (parsedErr?.error?.message) {
            upstreamMsg = String(parsedErr.error.message).slice(0, 260);
          }
        } catch {
          // keep raw snippet
        }
        lastError = `${model}: HTTP ${res.status} (${upstreamMsg})`;
        cascadeTried.push({ model, status: res.status, colo, reason: upstreamMsg });

        // Key / Auth error -> stop cascade immediately
        if (res.status === 401 || res.status === 403) {
          return jsonResponse(
            {
              error: 'API key Gemini bị từ chối hoặc hết quyền truy cập.',
              details: errText.slice(0, 240),
              cascadeTried,
            },
            502
          );
        }

        // Transient / quota / missing model -> fallback to next model
        if (
          res.status === 503 ||
          res.status === 429 ||
          res.status === 404 ||
          res.status >= 500 ||
          res.status === 400
        ) {
          continue;
        }
        continue;
      }

      const data = await res.json();
      const reply = extractGeminiReply(data);

      if (!reply) {
        const finishReason = data?.candidates?.[0]?.finishReason || 'EMPTY';
        lastError = `${model}: ${finishReason}`;
        cascadeTried.push({ model, status: `empty:${finishReason}`, colo });
        continue;
      }

      cascadeTried.push({ model, status: 200, colo });
      return jsonResponse({
        reply,
        model,
        colo,
        cascadeTried,
      });
    } catch (err) {
      const reason = err?.name === 'AbortError' ? 'timeout' : err?.message || 'network_error';
      lastError = `${model}: ${reason}`;
      cascadeTried.push({ model, status: reason });
    } finally {
      clearTimeout(timer);
    }
  }

  return jsonResponse(
    {
      error: 'Các model Gemini tạm thời quá tải hoặc phản hồi chậm. Vui lòng thử lại sau vài giây.',
      details: lastError,
      cascadeTried,
    },
    502
  );
}
