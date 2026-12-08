/**
 * Cloudflare Pages Function: /api/chat
 * Hardened Gemini Vision & Context-Aware Tutor endpoint:
 * - Strict Origin lock (trtran.pages.dev & *.trtran.pages.dev)
 * - Supabase JWT authentication (blocks guests & forged tokens)
 * - Tiered routing: VIP secret allowlist (unlimited, Gemini 4 priority)
 *   vs Standard accounts (15/hr, 40/day via Cloudflare KV, economy models)
 * - Zero diagnostic leakage in HTTP responses
 */

const VIP_CASCADE = [
  'gemini-4-hydrogen',
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash',
];

const STANDARD_CASCADE = [
  'gemini-2.5-flash',
  'gemini-3.5-flash-lite',
];

const DEFAULT_SUPABASE_URL = 'https://wountrjmdawtmnlzwepu.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_UaKbAqq0JFbFQvMTrVYwgA_-QPEQsqk';

const HOURLY_LIMIT = 15;
const DAILY_LIMIT = 40;
const IP_HOURLY_LIMIT = 25;

const AUTH_CACHE = new Map(); // sha256(token) -> { userId, email, expiresAt }
const FALLBACK_RL_MAP = new Map(); // in-isolate fallback if KV binding unavailable

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_IMAGE_BASE64_LEN = 4500000;

function isAllowedOrigin(origin) {
  if (typeof origin !== 'string') return false;
  const clean = origin.trim();
  return (
    clean === 'https://trtran.pages.dev' ||
    /^https:\/\/[a-z0-9-]+\.trtran\.pages\.dev$/i.test(clean)
  );
}

function resolveRequestOrigin(request) {
  const originHeader = request.headers.get('Origin');
  if (originHeader) {
    return isAllowedOrigin(originHeader) ? originHeader.trim() : null;
  }
  const referer = request.headers.get('Referer');
  if (referer) {
    try {
      const refOrigin = new URL(referer).origin;
      if (isAllowedOrigin(refOrigin)) return refOrigin;
    } catch {
      return null;
    }
  }
  return null;
}

function buildCorsHeaders(allowedOrigin) {
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function jsonResponse(payload, status = 200, allowedOrigin = null) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  };
  if (allowedOrigin) {
    Object.assign(headers, buildCorsHeaders(allowedOrigin));
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

function clipText(value, maxLen = 4000) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return trimmed.length > maxLen ? `${trimmed.slice(0, maxLen)}…` : trimmed;
}

function sanitizeImages(rawImages, maxCount = 3) {
  if (!Array.isArray(rawImages)) return [];
  const valid = [];
  for (const item of rawImages) {
    if (!item || typeof item.mimeType !== 'string' || typeof item.data !== 'string') continue;
    const mimeType = item.mimeType.trim().toLowerCase();
    if (!ALLOWED_IMAGE_MIMES.has(mimeType)) continue;
    const cleanData = item.data.replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
    if (!cleanData || cleanData.length > MAX_IMAGE_BASE64_LEN) continue;
    valid.push({ mimeType, data: cleanData });
    if (valid.length >= maxCount) break;
  }
  return valid;
}

async function sha256Hex(text) {
  const encoded = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  const bytes = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

async function verifySupabaseUser(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+(\S+)$/i);
  if (!match) return null;
  const token = match[1].trim();
  if (!token || token.length < 20) return null;

  const cacheKey = await sha256Hex(token);
  const now = Date.now();
  const cached = AUTH_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return { userId: cached.userId, email: cached.email };
  }

  const supabaseUrl = (env?.SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/+$/, '');
  const supabaseAnonKey = env?.SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort('auth_timeout'), 6000);

  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
      method: 'GET',
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${token}`,
      },
      signal: controller.signal,
    });

    if (!res.ok) {
      AUTH_CACHE.delete(cacheKey);
      return null;
    }

    const data = await res.json().catch(() => null);
    if (!data || !data.id || !data.email) return null;

    const user = {
      userId: String(data.id),
      email: String(data.email).trim().toLowerCase(),
    };

    if (AUTH_CACHE.size > 200) {
      AUTH_CACHE.clear();
    }
    AUTH_CACHE.set(cacheKey, {
      ...user,
      expiresAt: now + 60000,
    });
    return user;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function getVipEmailSet(env) {
  const raw = typeof env?.VIP_EMAILS === 'string' ? env.VIP_EMAILS : '';
  const set = new Set();
  for (const part of raw.split(',')) {
    const clean = part.trim().toLowerCase();
    if (clean) set.add(clean);
  }
  return set;
}

async function kvGetJson(kv, key) {
  if (kv) {
    const val = await kv.get(key, 'json').catch(() => null);
    return val;
  }
  const entry = FALLBACK_RL_MAP.get(key);
  if (!entry || entry.expiresAt <= Date.now()) return null;
  return entry.value;
}

async function kvPutJson(kv, key, value, ttlSeconds) {
  if (kv) {
    await kv.put(key, JSON.stringify(value), { expirationTtl: ttlSeconds }).catch(() => {});
    return;
  }
  if (FALLBACK_RL_MAP.size > 500) {
    FALLBACK_RL_MAP.clear();
  }
  FALLBACK_RL_MAP.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

async function checkAndConsumeStandardQuota(request, env, userId) {
  const kv = env?.AI_RATE_LIMIT_KV || null;
  const now = Date.now();
  const hourBucket = Math.floor(now / 3600000);
  const dayBucket = new Date(now).toISOString().slice(0, 10);
  const ip = (request.headers.get('CF-Connecting-IP') || 'unknown').trim();

  const userKey = `rl:u:${userId}`;
  const ipKey = `rl:ip:${ip}:${hourBucket}`;

  const [rawUserRec, rawIpRec] = await Promise.all([
    kvGetJson(kv, userKey),
    kvGetJson(kv, ipKey),
  ]);

  const hc = rawUserRec && rawUserRec.h === hourBucket ? Number(rawUserRec.hc || 0) : 0;
  const dc = rawUserRec && rawUserRec.d === dayBucket ? Number(rawUserRec.dc || 0) : 0;
  const ipCount = rawIpRec && typeof rawIpRec.c === 'number' ? rawIpRec.c : 0;

  if (hc >= HOURLY_LIMIT) {
    return {
      allowed: false,
      code: 'RATE_LIMIT_HOUR',
      error: `Bạn đã đạt giới hạn ${HOURLY_LIMIT} câu hỏi/giờ cho tài khoản tiêu chuẩn. Vui lòng thử lại sau.`,
    };
  }
  if (dc >= DAILY_LIMIT) {
    return {
      allowed: false,
      code: 'RATE_LIMIT_DAY',
      error: `Bạn đã đạt giới hạn ${DAILY_LIMIT} câu hỏi/ngày cho tài khoản tiêu chuẩn. Hạn mức sẽ mở lại vào ngày mai.`,
    };
  }
  if (ipCount >= IP_HOURLY_LIMIT) {
    return {
      allowed: false,
      code: 'RATE_LIMIT_IP',
      error: 'Quá nhiều yêu cầu từ kết nối mạng này trong 1 giờ. Vui lòng thử lại sau.',
    };
  }

  const newHc = hc + 1;
  const newDc = dc + 1;

  await Promise.all([
    kvPutJson(kv, userKey, { h: hourBucket, hc: newHc, d: dayBucket, dc: newDc }, 90000),
    kvPutJson(kv, ipKey, { c: ipCount + 1 }, 3700),
  ]);

  return {
    allowed: true,
    hourlyRemaining: Math.max(0, HOURLY_LIMIT - newHc),
    dailyRemaining: Math.max(0, DAILY_LIMIT - newDc),
  };
}

function buildSystemInstruction(pageContext, siteMap) {
  const ctxJson = JSON.stringify(pageContext || {}, null, 2).slice(0, 7500);
  const mapJson = JSON.stringify(siteMap || {}, null, 2).slice(0, 3500);

  return [
    'Bạn là **Gemini** — trợ lý AI hỗ trợ học Kỹ sư Mạng & luyện thi Cisco CCNA 200-301 tích hợp trên nền tảng **trtran NetEngineer**. Khi tự xưng hoặc được hỏi tên, luôn giữ nguyên tên là **Gemini**.',
    '',
    '## Nguyên tắc trả lời & Giải quyết vấn đề',
    '1. **Hiểu ngữ cảnh trang hiện tại**: Luôn đọc kỹ `ACTIVE_PAGE_CONTEXT` bên dưới để biết chính xác học viên đang xem bài lý thuyết nào, lab Packet Tracer bước nào, video CCNA nào, hay đang dùng công cụ Subnet / IOS CLI Sandbox nào. Trả lời thẳng vào đúng bài/lệnh/bước học viên đang mở.',
    '2. **Giải bài tập kỹ thuật tận gốc**:',
    '   - Với **Subnetting / VLSM / IPv4 / IPv6**: Trình bày từng bước rõ ràng (xác định prefix, block size = 256 - octet, Network ID, dải Host khả dụng, Broadcast IP, Wildcard mask). Kiểm tra chéo số học trước khi kết luận.',
    '   - Với **Cisco IOS CLI & Packet Tracer troubleshooting**: Phân tích triệu chứng, giải thích nguyên nhân gốc (VLAN mismatch, trunk allowed, native VLAN, passive-interface, wildcard/area OSPF, NAT inside/outside, ACL implicit deny...), kèm đúng lệnh kiểm tra (`show ...`) và lệnh sửa cấu hình đặt trong block ```ios.',
    '   - Không bịa đặt thông số thiết bị hay kết quả không có trong `ACTIVE_PAGE_CONTEXT` hoặc câu hỏi của người dùng; nếu thiếu thông số (ví dụ chưa biết IP/mask/mode IOS), hãy nêu rõ giả định hoặc hỏi lại ngắn gọn 1–2 ý cần thiết.',
    '3. **Điều hướng thông minh**: Khi gợi ý học viên xem thêm bài học, bài lab hoặc video liên quan trên web, hãy dùng đúng route hash từ `SITE_MAP` (ví dụ `#/lesson/p3-ospf`, `#/lab/lab-05-ospf-multiarea`, `#/ccna/ccna-day-26`, `#/tools/subnet`, `#/tools/ios-cli`, `#/sources`) để giao diện tự biến thành link bấm được.',
    '4. **Phong cách**: Tiếng Việt tự nhiên, súc tích, thuật ngữ mạng giữ tiếng Anh chuẩn (VLAN, Trunk, 802.1Q, RSTP, OSPF, NAT, ACL, BGP...) kèm giải thích dễ hiểu cho người mới.',
    '5. **Đọc & Phân tích Hình ảnh (Vision)**: Khi học viên gửi kèm ảnh (sơ đồ Packet Tracer, terminal Cisco IOS, Wireshark, bảng chia IP / đề thi CCNA), hãy quan sát kỹ nhãn cổng (`Fa0/x`, `G0/x`), màu đèn link (xanh/cam/đỏ), dòng nhắc lệnh & thông báo lỗi `%...`, IP/Mask ghi trong ảnh; trích dẫn chính xác thông số đọc được từ ảnh, đối chiếu với `ACTIVE_PAGE_CONTEXT` và hướng dẫn từng bước xử lý cụ thể.',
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

function buildContents(history, message, validImages) {
  const contents = [];
  let attachedHistoryImages = false;

  if (Array.isArray(history)) {
    const recent = history.slice(-10);
    let lastImageTurnIdx = -1;
    for (let i = recent.length - 1; i >= 0; i--) {
      if (recent[i] && recent[i].role !== 'model' && Array.isArray(recent[i].images) && recent[i].images.length > 0) {
        lastImageTurnIdx = i;
        break;
      }
    }

    for (let i = 0; i < recent.length; i++) {
      const turn = recent[i];
      if (!turn) continue;
      const role = turn.role === 'model' ? 'model' : 'user';
      const parts = [];

      if (role === 'user' && i === lastImageTurnIdx && !attachedHistoryImages) {
        const histImgs = sanitizeImages(turn.images, 2);
        for (const img of histImgs) {
          parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
        }
        if (histImgs.length > 0) attachedHistoryImages = true;
      }

      const text = typeof turn.text === 'string' ? clipText(turn.text, 3000) : '';
      if (text) {
        parts.push({ text });
      } else if (parts.length > 0) {
        parts.push({ text: 'Hãy phân tích hình ảnh đính kèm.' });
      }

      if (parts.length > 0) {
        contents.push({ role, parts });
      }
    }
  }

  const curParts = [];
  for (const img of validImages || []) {
    curParts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
  }
  curParts.push({ text: message });
  contents.push({ role: 'user', parts: curParts });
  return contents;
}

function buildModelCascade(isVip, preferredModel) {
  const base = isVip ? VIP_CASCADE : STANDARD_CASCADE;
  if (!isVip || !preferredModel || typeof preferredModel !== 'string') {
    return base;
  }
  const clean = preferredModel.trim();
  if (!clean) return base;
  return [clean, ...base.filter((m) => m !== clean)];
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

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function invokeUpstreamModel(context, apiKey, model, payload, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort('timeout'), timeoutMs + 1200);

  try {
    let res;
    if (context.env?.GEMINI_PROXY) {
      res = await context.env.GEMINI_PROXY.fetch('https://gemini-proxy.internal/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, payload, timeoutMs }),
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
        body: JSON.stringify({ model, payload, timeoutMs }),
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

    if (!res.ok) {
      return { ok: false, status: res.status };
    }

    const data = await res.json().catch(() => null);
    const reply = extractGeminiReply(data);
    if (!reply) {
      return { ok: false, status: 502 };
    }

    return { ok: true, reply };
  } catch {
    return { ok: false, status: 504 };
  } finally {
    clearTimeout(timer);
  }
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get('Origin');
  if (!isAllowedOrigin(origin)) {
    return new Response(
      JSON.stringify({ error: 'Nguồn truy cập không hợp lệ.', code: 'FORBIDDEN_ORIGIN' }),
      {
        status: 403,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }
  return new Response(null, { status: 204, headers: buildCorsHeaders(origin.trim()) });
}

export async function onRequestPost(context) {
  const allowedOrigin = resolveRequestOrigin(context.request);
  if (!allowedOrigin) {
    return jsonResponse(
      { error: 'Nguồn truy cập không hợp lệ.', code: 'FORBIDDEN_ORIGIN' },
      403
    );
  }

  const authUser = await verifySupabaseUser(context.request, context.env);
  if (!authUser) {
    return jsonResponse(
      { error: 'Vui lòng đăng nhập tài khoản để sử dụng Gemini.', code: 'AUTH_REQUIRED' },
      401,
      allowedOrigin
    );
  }

  const apiKey = typeof context.env?.GEMINI_API_KEY === 'string'
    ? context.env.GEMINI_API_KEY.trim()
    : '';
  const hasProxy = Boolean(context.env?.GEMINI_PROXY || context.env?.GEMINI_PROXY_URL);
  if (!apiKey && !hasProxy) {
    return jsonResponse(
      { error: 'Dịch vụ Gemini chưa sẵn sàng.', code: 'SERVICE_UNAVAILABLE' },
      503,
      allowedOrigin
    );
  }

  let body;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse(
      { error: 'Dữ liệu yêu cầu không hợp lệ.', code: 'BAD_REQUEST' },
      400,
      allowedOrigin
    );
  }

  const validImages = sanitizeImages(body?.images, 3);
  let message = clipText(body?.message, 4000);
  if (!message && validImages.length === 0) {
    return jsonResponse(
      { error: 'Vui lòng nhập câu hỏi hoặc đính kèm hình ảnh.', code: 'EMPTY_INPUT' },
      400,
      allowedOrigin
    );
  }
  if (!message && validImages.length > 0) {
    message = 'Hãy phân tích chi tiết hình ảnh này (sơ đồ mạng, lệnh CLI, lỗi cấu hình hoặc đề bài) và hướng dẫn cách giải quyết.';
  }

  const vipSet = getVipEmailSet(context.env);
  const isVip = vipSet.has(authUser.email);

  let quotaInfo = null;
  if (!isVip) {
    const quotaResult = await checkAndConsumeStandardQuota(
      context.request,
      context.env,
      authUser.userId
    );
    if (!quotaResult.allowed) {
      return jsonResponse(
        { error: quotaResult.error, code: quotaResult.code },
        429,
        allowedOrigin
      );
    }
    quotaInfo = {
      hourlyRemaining: quotaResult.hourlyRemaining,
      dailyRemaining: quotaResult.dailyRemaining,
    };
  }

  const systemInstruction = buildSystemInstruction(body?.pageContext, body?.siteMap);
  const contents = buildContents(body?.history, message, validImages);
  const cascade = buildModelCascade(isVip, context.env?.GEMINI_MODEL);
  const hasImages =
    validImages.length > 0 || contents.some((c) => c.parts.some((p) => Boolean(p.inlineData)));

  const payload = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents,
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: isVip ? 4096 : 1536,
    },
  };

  for (const model of cascade) {
    const timeoutMs = hasImages
      ? model === 'gemini-4-hydrogen'
        ? 11000
        : 16500
      : model === 'gemini-4-hydrogen'
        ? 6500
        : 9500;

    const startedAt = Date.now();
    let attempt = await invokeUpstreamModel(context, apiKey, model, payload, timeoutMs);

    if (!attempt.ok && isVip && model === 'gemini-4-hydrogen' && attempt.status === 503 && Date.now() - startedAt < 3500) {
      await sleep(600);
      attempt = await invokeUpstreamModel(context, apiKey, model, payload, timeoutMs);
    }

    if (!attempt.ok) {
      if (attempt.status === 401 || attempt.status === 403) {
        return jsonResponse(
          {
            error: 'Dịch vụ Gemini tạm thời gián đoạn xác thực. Vui lòng thử lại sau.',
            code: 'UPSTREAM_UNAVAILABLE',
          },
          502,
          allowedOrigin
        );
      }
      continue;
    }

    return jsonResponse(
      {
        reply: attempt.reply,
        model,
        tier: isVip ? 'vip' : 'standard',
        quota: quotaInfo,
      },
      200,
      allowedOrigin
    );
  }

  return jsonResponse(
    {
      error: 'Các model Gemini tạm thời quá tải hoặc phản hồi chậm. Vui lòng thử lại sau vài giây.',
      code: 'UPSTREAM_UNAVAILABLE',
    },
    502,
    allowedOrigin
  );
}
