(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  var USERS_KEY = 'uet_neteng_users_v2';
  var SESSION_KEY = 'uet_neteng_session_v2';
  var LEGACY_V1_KEY = 'uet_neteng_academy_v1';
  var PROGRESS_PREFIX = 'uet_neteng_progress_v2_';

  var AVATAR_COLORS = ['#0284c7', '#4f46e5', '#059669', '#d97706', '#dc2626', '#7c3aed', '#0d9488'];

  var GUEST_PROFILE = {
    userId: 'guest',
    mode: 'guest',
    displayName: 'Khách (Chưa đăng nhập)',
    identifier: 'guest',
    email: '',
    cohort: 'CCNA 200-301 Track',
    avatarColor: '#64748b',
    accessToken: '',
    refreshToken: '',
    lastSyncAt: null,
    syncStatus: 'local'
  };

  // Standard Pure-JS SHA-256 (works deterministically over file:// and https://)
  function sha256(str) {
    var K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    var bytes = unescape(encodeURIComponent(str));
    var words = [];
    var bitLen = bytes.length * 8;
    for (var i = 0; i < bytes.length; i++) {
      words[i >> 2] |= (bytes.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
    }
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[((bitLen + 64 >> 9) << 4) + 15] = bitLen;

    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var W = new Array(64);

    function rrot(x, n) { return (x >>> n) | (x << (32 - n)); }

    for (var b = 0; b < words.length; b += 16) {
      for (var j = 0; j < 16; j++) W[j] = words[b + j] | 0;
      for (var t = 16; t < 64; t++) {
        var s0 = rrot(W[t - 15], 7) ^ rrot(W[t - 15], 18) ^ (W[t - 15] >>> 3);
        var s1 = rrot(W[t - 2], 17) ^ rrot(W[t - 2], 19) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
      }
      var a = H[0], b0 = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (var r = 0; r < 64; r++) {
        var S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + K[r] + W[r]) | 0;
        var S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
        var maj = (a & b0) ^ (a & c) ^ (b0 & c);
        var temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b0; b0 = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b0) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (v) { return (v >>> 0).toString(16).padStart(8, '0'); }).join('');
  }

  function randomHex(len) {
    var out = '';
    var chars = '0123456789abcdef';
    for (var i = 0; i < len; i++) {
      out += chars[Math.floor(Math.random() * 16)];
    }
    return out;
  }

  function encodeUtf8Base64(text) {
    return btoa(unescape(encodeURIComponent(text)));
  }

  function decodeUtf8Base64(b64) {
    return decodeURIComponent(escape(atob(b64)));
  }

  var currentUser = Object.assign({}, GUEST_PROFILE);
  var listeners = [];
  var syncTimer = null;

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(currentUser); } catch (e) {}
    });
  }

  function readUsersMap() {
    try {
      var raw = localStorage.getItem(USERS_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) {
      return {};
    }
  }

  function writeUsersMap(map) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function saveSession(sessionObj, replaceAll) {
    var base = replaceAll ? GUEST_PROFILE : (currentUser || GUEST_PROFILE);
    currentUser = Object.assign({}, GUEST_PROFILE, base, sessionObj);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
    } catch (e) {}
    notify();
  }

  async function refreshCloudSession() {
    if (currentUser.mode !== 'supabase' || !currentUser.refreshToken || !window.NetEng || !window.NetEng.CloudConfig || !window.NetEng.CloudConfig.isConfigured()) {
      return false;
    }
    var cfg = window.NetEng.CloudConfig.get();
    try {
      var resp = await fetch(cfg.supabaseUrl + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: cloudHeaders(cfg),
        body: JSON.stringify({ refresh_token: currentUser.refreshToken })
      });
      var data = await resp.json().catch(function () { return {}; });
      var sess = (data && data.session) ? data.session : data;
      if (!resp.ok || !sess || !sess.access_token) {
        return false;
      }
      saveSession({
        accessToken: sess.access_token,
        refreshToken: sess.refresh_token || currentUser.refreshToken
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  function readUserProgressRaw(userId) {
    try {
      var raw = localStorage.getItem(PROGRESS_PREFIX + userId);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function migrateLegacyV1ToGuestIfNeeded() {
    try {
      var legacy = localStorage.getItem(LEGACY_V1_KEY);
      var guestExisting = localStorage.getItem(PROGRESS_PREFIX + 'guest');
      if (legacy && !guestExisting) {
        localStorage.setItem(PROGRESS_PREFIX + 'guest', legacy);
      }
    } catch (e) {}
  }

  function looksLikeEmail(str) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(str || '').trim());
  }

  function friendlyAuthError(msg, fallback) {
    var raw = String(msg || '').trim();
    if (!raw) return fallback;
    if (/already registered|already been registered/i.test(raw)) {
      return 'Email này đã được đăng ký. Vui lòng chuyển sang tab Đăng nhập.';
    }
    if (/invalid login credentials/i.test(raw)) {
      return 'Email hoặc mật khẩu không chính xác.';
    }
    if (/email not confirmed/i.test(raw)) {
      return 'Email chưa được xác nhận. Vui lòng kiểm tra hộp thư của bạn.';
    }
    if (/password.*6|at least 6/i.test(raw)) {
      return 'Mật khẩu cần từ 6 ký tự trở lên.';
    }
    if (/rate limit|too many requests/i.test(raw)) {
      return 'Thao tác quá nhanh, vui lòng đợi một lát rồi thử lại.';
    }
    if (/invalid.*email|unable to validate email/i.test(raw)) {
      return 'Địa chỉ email không hợp lệ.';
    }
    if (/failed to fetch|networkerror|load failed/i.test(raw)) {
      return 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng rồi thử lại.';
    }
    return raw;
  }

  function getInitials(name) {
    var parts = String(name || 'U').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function cloudHeaders(cfg, accessToken) {
    var h = {
      'Content-Type': 'application/json',
      'apikey': cfg.supabaseAnonKey
    };
    if (accessToken) {
      h['Authorization'] = 'Bearer ' + accessToken;
    }
    return h;
  }

  var Auth = {
    AVATAR_COLORS: AVATAR_COLORS,
    getInitials: getInitials,

    init: function () {
      migrateLegacyV1ToGuestIfNeeded();
      if (this.isCloudConfigured()) {
        try {
          localStorage.removeItem(USERS_KEY);
        } catch (e) {}
      }
      try {
        var raw = localStorage.getItem(SESSION_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.userId) {
            currentUser = Object.assign({}, GUEST_PROFILE, parsed);
            if (currentUser.mode === 'supabase' && currentUser.syncStatus === 'error') {
              currentUser.syncStatus = 'local';
            }
          }
        }
      } catch (e) {
        currentUser = Object.assign({}, GUEST_PROFILE);
      }
      return currentUser;
    },

    subscribe: function (fn) {
      if (typeof fn === 'function') listeners.push(fn);
    },

    getCurrentUser: function () {
      return currentUser;
    },

    isGuest: function () {
      return !currentUser || currentUser.mode === 'guest' || currentUser.userId === 'guest';
    },

    isCloudConfigured: function () {
      return Boolean(window.NetEng.CloudConfig && window.NetEng.CloudConfig.isConfigured());
    },

    listLocalAccounts: function () {
      if (this.isCloudConfigured()) return [];
      var map = readUsersMap();
      return Object.keys(map).map(function (k) {
        var u = map[k];
        return {
          id: u.id,
          identifier: u.identifier,
          displayName: u.displayName,
          cohort: u.cohort,
          avatarColor: u.avatarColor || '#0284c7',
          createdAt: u.createdAt
        };
      });
    },

    register: async function (opts) {
      var displayName = String((opts && opts.displayName) || '').trim();
      var identifier = String((opts && opts.identifier) || '').trim();
      var normId = identifier.toLowerCase();
      var password = String((opts && opts.password) || '');
      var cohort = String((opts && opts.cohort) || 'CCNA 200-301 Track').trim();
      var colorIdx = normId ? (normId.charCodeAt(0) % AVATAR_COLORS.length) : 0;
      var avatarColor = (opts && opts.avatarColor) || AVATAR_COLORS[colorIdx];
      var mergeGuest = opts && opts.mergeGuestProgress !== false;

      if (displayName.length < 2) throw new Error('Vui lòng nhập Tên ít nhất 2 ký tự.');
      if (this.isCloudConfigured()) {
        if (!looksLikeEmail(normId)) throw new Error('Vui lòng nhập địa chỉ Email hợp lệ.');
      } else if (normId.length < 3) {
        throw new Error('Email hoặc tên đăng nhập phải từ 3 ký tự trở lên.');
      }
      if (password.length < 4) throw new Error('Mật khẩu cần tối thiểu 4 ký tự.');

      var guestData = mergeGuest ? readUserProgressRaw('guest') : null;

      // Cloud path (Supabase Auth) if configured and email is provided
      if (this.isCloudConfigured() && looksLikeEmail(normId)) {
        if (password.length < 6) {
          throw new Error('Mật khẩu cho tài khoản email cần từ 6 ký tự trở lên.');
        }
        var cfg = window.NetEng.CloudConfig.get();
        var resp;
        try {
          resp = await fetch(cfg.supabaseUrl + '/auth/v1/signup', {
            method: 'POST',
            headers: cloudHeaders(cfg),
            body: JSON.stringify({
              email: normId,
              password: password,
              data: { display_name: displayName, cohort: cohort, avatar_color: avatarColor }
            })
          });
        } catch (netErr) {
          throw new Error('Không thể kết nối đến máy chủ đăng ký. Vui lòng kiểm tra kết nối mạng rồi thử lại.');
        }
        var data = await resp.json().catch(function () { return {}; });
        if (!resp.ok) {
          throw new Error(friendlyAuthError(data.msg || data.error_description || data.message, 'Đăng ký tài khoản thất bại.'));
        }
        var sess = (data && data.session) ? data.session : data;
        var accessToken = sess && sess.access_token ? sess.access_token : '';
        var refreshToken = sess && sess.refresh_token ? sess.refresh_token : '';
        var sbUser = (data && data.user) || (sess && sess.user) || null;
        if (!accessToken || !sbUser) {
          throw new Error('Đã tạo tài khoản! Vui lòng kiểm tra hộp thư để xác nhận Email rồi Đăng nhập.');
        }
        var uid = sbUser.id;
        saveSession({
          userId: uid,
          mode: 'supabase',
          displayName: displayName,
          identifier: normId,
          email: normId,
          cohort: cohort,
          avatarColor: avatarColor,
          accessToken: accessToken,
          refreshToken: refreshToken,
          syncStatus: 'syncing',
          lastSyncAt: null
        }, true);
        if (window.NetEng.State) {
          window.NetEng.State.loadForUser(uid);
          if (guestData) window.NetEng.State.mergeProgressFrom(guestData);
        }
        await this.syncNow();
        return currentUser;
      }

      // Local isolated account with salted SHA-256
      var users = readUsersMap();
      if (users[normId]) {
        throw new Error('Tài khoản "' + identifier + '" đã tồn tại trên trình duyệt này. Vui lòng chuyển sang tab Đăng nhập.');
      }

      var salt = randomHex(16);
      var passHash = sha256(salt + ':' + password);
      var localUserId = 'usr_' + sha256(normId + ':' + salt).slice(0, 12);

      users[normId] = {
        id: localUserId,
        identifier: identifier,
        normId: normId,
        displayName: displayName,
        cohort: cohort,
        avatarColor: avatarColor,
        salt: salt,
        passwordHash: passHash,
        createdAt: new Date().toISOString()
      };
      writeUsersMap(users);

      saveSession({
        userId: localUserId,
        mode: 'local',
        displayName: displayName,
        identifier: identifier,
        email: looksLikeEmail(normId) ? normId : '',
        cohort: cohort,
        avatarColor: avatarColor,
        accessToken: '',
        refreshToken: '',
        syncStatus: 'local',
        lastSyncAt: new Date().toISOString()
      }, true);

      if (window.NetEng.State) {
        window.NetEng.State.loadForUser(localUserId);
        if (guestData) window.NetEng.State.mergeProgressFrom(guestData);
      }
      return currentUser;
    },

    login: async function (opts) {
      var identifier = String((opts && opts.identifier) || '').trim();
      var normId = identifier.toLowerCase();
      var password = String((opts && opts.password) || '');
      var mergeGuest = Boolean(opts && opts.mergeGuestProgress);

      if (!normId || !password) throw new Error('Vui lòng nhập đầy đủ Tên đăng nhập/Email và Mật khẩu.');

      var guestData = mergeGuest ? readUserProgressRaw('guest') : null;

      // Cloud path if Supabase configured + email login
      if (this.isCloudConfigured() && looksLikeEmail(normId)) {
        var cfg = window.NetEng.CloudConfig.get();
        var resp = null;
        var netErr = null;
        try {
          resp = await fetch(cfg.supabaseUrl + '/auth/v1/token?grant_type=password', {
            method: 'POST',
            headers: cloudHeaders(cfg),
            body: JSON.stringify({ email: normId, password: password })
          });
        } catch (err) {
          netErr = err;
        }
        if (netErr) {
          if (!readUsersMap()[normId]) {
            throw new Error('Không thể kết nối đến máy chủ đăng nhập. Vui lòng kiểm tra kết nối mạng rồi thử lại.');
          }
        } else {
          var data = await resp.json().catch(function () { return {}; });
          var sess = (data && data.session) ? data.session : data;
          var accessToken = sess && sess.access_token ? sess.access_token : '';
          var refreshToken = sess && sess.refresh_token ? sess.refresh_token : '';
          var sbUser = (data && data.user) || (sess && sess.user) || null;
          if (!resp.ok || !accessToken || !sbUser) {
            throw new Error(friendlyAuthError(data.error_description || data.msg || data.message, 'Email hoặc mật khẩu không chính xác.'));
          }
          var meta = sbUser.user_metadata || {};
          var uid = sbUser.id;
          saveSession({
            userId: uid,
            mode: 'supabase',
            displayName: meta.display_name || normId.split('@')[0],
            identifier: normId,
            email: normId,
            cohort: meta.cohort || 'CCNA 200-301 Track',
            avatarColor: meta.avatar_color || '#0284c7',
            accessToken: accessToken,
            refreshToken: refreshToken,
            syncStatus: 'syncing'
          }, true);
          if (window.NetEng.State) {
            window.NetEng.State.loadForUser(uid);
          }
          await this.pullCloudProgress();
          if (guestData && window.NetEng.State) {
            window.NetEng.State.mergeProgressFrom(guestData);
            await this.syncNow();
          }
          return currentUser;
        }
      }

      // Local verification
      var users = readUsersMap();
      var account = users[normId];
      if (!account) {
        throw new Error('Không tìm thấy tài khoản "' + identifier + '" trên máy này. Hãy chọn tab Tạo tài khoản mới hoặc dùng Mã đồng bộ.');
      }
      var checkHash = sha256(account.salt + ':' + password);
      if (checkHash !== account.passwordHash) {
        throw new Error('Mật khẩu không chính xác.');
      }

      saveSession({
        userId: account.id,
        mode: 'local',
        displayName: account.displayName,
        identifier: account.identifier,
        email: looksLikeEmail(account.normId) ? account.normId : '',
        cohort: account.cohort || 'CCNA 200-301 Track',
        avatarColor: account.avatarColor || '#0284c7',
        accessToken: '',
        refreshToken: '',
        syncStatus: 'local',
        lastSyncAt: new Date().toISOString()
      }, true);

      if (window.NetEng.State) {
        window.NetEng.State.loadForUser(account.id);
        if (guestData) window.NetEng.State.mergeProgressFrom(guestData);
      }
      return currentUser;
    },

    updateProfile: function (opts) {
      if (this.isGuest()) return currentUser;
      var displayName = String((opts && opts.displayName) || currentUser.displayName).trim();
      var cohort = String((opts && opts.cohort) || currentUser.cohort).trim();
      var avatarColor = (opts && opts.avatarColor) || currentUser.avatarColor;

      if (currentUser.mode === 'local') {
        var users = readUsersMap();
        var key = String(currentUser.identifier || '').toLowerCase();
        if (users[key]) {
          users[key].displayName = displayName;
          users[key].cohort = cohort;
          users[key].avatarColor = avatarColor;
          writeUsersMap(users);
        }
      }
      saveSession({
        displayName: displayName,
        cohort: cohort,
        avatarColor: avatarColor
      });
      if (currentUser.mode === 'supabase') {
        this.scheduleCloudPush(window.NetEng.State ? window.NetEng.State.get() : null);
      }
      return currentUser;
    },

    logout: function () {
      clearTimeout(syncTimer);
      saveSession(GUEST_PROFILE, true);
      if (window.NetEng.State) {
        window.NetEng.State.loadForUser('guest');
      }
      return currentUser;
    },

    exportSyncCode: function () {
      var st = window.NetEng.State ? window.NetEng.State.get() : {};
      var payload = {
        v: 2,
        exportedAt: new Date().toISOString(),
        profile: {
          userId: currentUser.userId,
          displayName: currentUser.displayName,
          identifier: currentUser.identifier,
          cohort: currentUser.cohort,
          avatarColor: currentUser.avatarColor
        },
        progress: st
      };
      return 'UETNE2:' + encodeUtf8Base64(JSON.stringify(payload));
    },

    importSyncCode: function (rawCode) {
      var clean = String(rawCode || '').trim();
      if (clean.indexOf('UETNE2:') !== 0) {
        throw new Error('Mã đồng bộ không hợp lệ (phải bắt đầu bằng UETNE2:).');
      }
      var decoded = decodeUtf8Base64(clean.slice(7));
      var parsed = JSON.parse(decoded);
      if (!parsed || !parsed.progress || !parsed.profile) {
        throw new Error('Dữ liệu bên trong mã đồng bộ bị thiếu.');
      }
      var prof = parsed.profile;
      var targetUid = prof.userId && prof.userId !== 'guest'
        ? prof.userId
        : ('usr_' + sha256(String(prof.identifier || prof.displayName) + ':sync').slice(0, 12));

      // Ensure local account stub exists if it wasn't registered on this new browser
      var normId = String(prof.identifier || targetUid).toLowerCase();
      var users = readUsersMap();
      if (!users[normId] && targetUid !== 'guest') {
        var salt = randomHex(16);
        users[normId] = {
          id: targetUid,
          identifier: prof.identifier || normId,
          normId: normId,
          displayName: prof.displayName || 'Học viên Network',
          cohort: prof.cohort || 'CCNA 200-301 Track',
          avatarColor: prof.avatarColor || '#0284c7',
          salt: salt,
          passwordHash: sha256(salt + ':123456'),
          createdAt: new Date().toISOString()
        };
        writeUsersMap(users);
      }

      saveSession({
        userId: targetUid,
        mode: targetUid === 'guest' ? 'guest' : 'local',
        displayName: prof.displayName || 'Học viên Network',
        identifier: prof.identifier || targetUid,
        cohort: prof.cohort || 'CCNA 200-301 Track',
        avatarColor: prof.avatarColor || '#0284c7',
        syncStatus: 'local',
        lastSyncAt: new Date().toISOString()
      }, true);

      if (window.NetEng.State) {
        window.NetEng.State.loadForUser(targetUid);
        window.NetEng.State.mergeProgressFrom(parsed.progress);
      }
      return currentUser;
    },

    pullCloudProgress: async function () {
      if (currentUser.mode !== 'supabase' || !currentUser.accessToken || !this.isCloudConfigured()) return false;
      var cfg = window.NetEng.CloudConfig.get();
      async function isAuthExpiredFailure(resp) {
        var errBody = await resp.clone().json().catch(function () { return {}; });
        return resp.status === 401 && errBody.code !== '42501';
      }
      try {
        var url = cfg.supabaseUrl + '/rest/v1/' + cfg.tableName + '?user_id=eq.' + encodeURIComponent(currentUser.userId) + '&select=progress_json,updated_at';
        var resp = await fetch(url, { headers: cloudHeaders(cfg, currentUser.accessToken) });
        if (!resp.ok) {
          var expired = await isAuthExpiredFailure(resp);
          if (expired && await refreshCloudSession()) {
            resp = await fetch(url, { headers: cloudHeaders(cfg, currentUser.accessToken) });
            if (!resp.ok) {
              var retryExpired = await isAuthExpiredFailure(resp);
              saveSession({ syncStatus: retryExpired ? 'auth_expired' : 'local' });
              return false;
            }
          } else {
            saveSession({ syncStatus: expired ? 'auth_expired' : 'local' });
            return false;
          }
        }
        var rows = await resp.json();
        if (Array.isArray(rows) && rows.length > 0 && rows[0].progress_json) {
          if (window.NetEng.State) {
            window.NetEng.State.mergeProgressFrom(rows[0].progress_json);
          }
        }
        saveSession({ syncStatus: 'synced', lastSyncAt: new Date().toISOString() });
        return true;
      } catch (e) {
        saveSession({ syncStatus: 'local' });
        return false;
      }
    },

    syncNow: async function () {
      if (currentUser.mode !== 'supabase' || !currentUser.accessToken || !this.isCloudConfigured()) return false;
      var cfg = window.NetEng.CloudConfig.get();
      var stateObj = window.NetEng.State ? window.NetEng.State.get() : {};
      async function isAuthExpiredFailure(resp) {
        var errBody = await resp.clone().json().catch(function () { return {}; });
        return resp.status === 401 && errBody.code !== '42501';
      }
      saveSession({ syncStatus: 'syncing' });
      var upsertUrl = cfg.supabaseUrl + '/rest/v1/' + cfg.tableName + '?on_conflict=user_id';
      var payload = JSON.stringify({
        user_id: currentUser.userId,
        display_name: currentUser.displayName,
        cohort: currentUser.cohort,
        progress_json: stateObj,
        updated_at: new Date().toISOString()
      });
      try {
        var resp = await fetch(upsertUrl, {
          method: 'POST',
          headers: Object.assign(cloudHeaders(cfg, currentUser.accessToken), {
            'Prefer': 'resolution=merge-duplicates'
          }),
          body: payload
        });
        if (!resp.ok) {
          var expired = await isAuthExpiredFailure(resp);
          if (expired && await refreshCloudSession()) {
            resp = await fetch(upsertUrl, {
              method: 'POST',
              headers: Object.assign(cloudHeaders(cfg, currentUser.accessToken), {
                'Prefer': 'resolution=merge-duplicates'
              }),
              body: payload
            });
            if (!resp.ok) {
              var retryExpired = await isAuthExpiredFailure(resp);
              saveSession({ syncStatus: retryExpired ? 'auth_expired' : 'local' });
              return false;
            }
          } else {
            saveSession({ syncStatus: expired ? 'auth_expired' : 'local' });
            return false;
          }
        }
        saveSession({ syncStatus: 'synced', lastSyncAt: new Date().toISOString() });
        return true;
      } catch (e) {
        saveSession({ syncStatus: 'local' });
        return false;
      }
    },

    scheduleCloudPush: function () {
      if (currentUser.mode !== 'supabase' || !currentUser.accessToken || !this.isCloudConfigured()) return;
      var self = this;
      clearTimeout(syncTimer);
      saveSession({ syncStatus: 'syncing' });
      syncTimer = setTimeout(function () {
        self.syncNow();
      }, 1500);
    },

    refreshSession: refreshCloudSession
  };

  window.NetEng.Auth = Auth;
})();
