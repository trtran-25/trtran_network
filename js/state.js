(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  var PROGRESS_PREFIX = 'uet_neteng_progress_v2_';

  function cloneDefault() {
    return {
      theme: 'dark',
      updatedAt: new Date().toISOString(),
      lastVisitedHash: '#/dashboard',
      lastActiveItem: null,
      completedLessons: {},
      quizScores: {},
      labSteps: {},
      completedLabs: {},
      completedCcna: {},
      ccnaQuizScores: {},
      iosChallenges: {},
      subnetSolvedCount: 0,
      notes: {},
      studyDays: []
    };
  }

  var state = cloneDefault();
  var activeUserId = 'guest';
  var listeners = [];

  function getStorageKey(uid) {
    return PROGRESS_PREFIX + (uid || activeUserId || 'guest');
  }

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function mergeDeep(base, incoming) {
    if (!incoming || typeof incoming !== 'object') return base;
    var out = Object.assign({}, base);
    Object.keys(base).forEach(function (k) {
      if (incoming[k] !== undefined && incoming[k] !== null) {
        if (typeof base[k] === 'object' && !Array.isArray(base[k]) && base[k] !== null) {
          out[k] = Object.assign({}, base[k], incoming[k]);
        } else {
          out[k] = incoming[k];
        }
      }
    });
    return out;
  }

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(state); } catch (e) {}
    });
  }

  var State = {
    init: function () {
      var uid = 'guest';
      if (window.NetEng.Auth && window.NetEng.Auth.getCurrentUser) {
        uid = window.NetEng.Auth.getCurrentUser().userId || 'guest';
      }
      return this.loadForUser(uid);
    },

    loadForUser: function (uid) {
      activeUserId = uid || 'guest';
      try {
        var raw = localStorage.getItem(getStorageKey(activeUserId));
        if (raw) {
          state = mergeDeep(cloneDefault(), JSON.parse(raw));
        } else {
          state = cloneDefault();
        }
      } catch (e) {
        state = cloneDefault();
      }
      try {
        if (!localStorage.getItem('uet_neteng_ui_v2_noc')) {
          localStorage.setItem('uet_neteng_ui_v2_noc', '1');
          state.theme = 'dark';
          localStorage.setItem(getStorageKey(activeUserId), JSON.stringify(state));
        }
      } catch (e) {}
      document.documentElement.setAttribute('data-theme', state.theme || 'dark');
      notify();
      return state;
    },

    mergeProgressFrom: function (other) {
      if (!other || typeof other !== 'object') return state;
      Object.assign(state.completedLessons, other.completedLessons || {});
      Object.assign(state.completedLabs, other.completedLabs || {});
      Object.assign(state.completedCcna, other.completedCcna || {});
      Object.assign(state.iosChallenges, other.iosChallenges || {});

      if (other.labSteps) {
        Object.keys(other.labSteps).forEach(function (labId) {
          state.labSteps[labId] = Object.assign({}, state.labSteps[labId] || {}, other.labSteps[labId]);
        });
      }
      if (other.quizScores) {
        Object.keys(other.quizScores).forEach(function (lid) {
          var cur = state.quizScores[lid];
          var inc = other.quizScores[lid];
          if (!cur || (inc && (inc.bestScore || 0) > (cur.bestScore || 0))) {
            state.quizScores[lid] = inc;
          }
        });
      }
      if (other.ccnaQuizScores) {
        Object.keys(other.ccnaQuizScores).forEach(function (cid) {
          var curC = state.ccnaQuizScores[cid];
          var incC = other.ccnaQuizScores[cid];
          if (!curC || (incC && (incC.bestScore || 0) > (curC.bestScore || 0))) {
            state.ccnaQuizScores[cid] = incC;
          }
        });
      }
      state.subnetSolvedCount = Math.max(state.subnetSolvedCount || 0, other.subnetSolvedCount || 0);
      if (other.notes) {
        Object.keys(other.notes).forEach(function (nid) {
          if (other.notes[nid] && !state.notes[nid]) {
            state.notes[nid] = other.notes[nid];
          }
        });
      }
      if (Array.isArray(other.studyDays)) {
        var daySet = {};
        (state.studyDays || []).concat(other.studyDays).forEach(function (d) { daySet[d] = true; });
        state.studyDays = Object.keys(daySet).sort().slice(-365);
      }
      this.save(true);
      return state;
    },

    get: function () {
      return state;
    },

    subscribe: function (fn) {
      if (typeof fn === 'function') listeners.push(fn);
    },

    save: function (skipCloudSchedule) {
      state.updatedAt = new Date().toISOString();
      try {
        localStorage.setItem(getStorageKey(activeUserId), JSON.stringify(state));
      } catch (e) {}
      if (!skipCloudSchedule && window.NetEng.Auth && window.NetEng.Auth.scheduleCloudPush) {
        window.NetEng.Auth.scheduleCloudPush(state);
      }
      notify();
    },

    recordStudyToday: function () {
      var today = todayStr();
      if (!Array.isArray(state.studyDays)) state.studyDays = [];
      if (state.studyDays.indexOf(today) === -1) {
        state.studyDays.push(today);
        if (state.studyDays.length > 365) {
          state.studyDays = state.studyDays.slice(-365);
        }
      }
    },

    getStreak: function () {
      if (!state.studyDays || state.studyDays.length === 0) return 0;
      var set = new Set(state.studyDays);
      var streak = 0;
      var cursor = new Date();
      var today = todayStr();
      if (!set.has(today)) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (true) {
        var m = String(cursor.getMonth() + 1).padStart(2, '0');
        var d = String(cursor.getDate()).padStart(2, '0');
        var key = cursor.getFullYear() + '-' + m + '-' + d;
        if (set.has(key)) {
          streak += 1;
          cursor.setDate(cursor.getDate() - 1);
        } else {
          break;
        }
      }
      return streak;
    },

    setTheme: function (theme) {
      state.theme = theme === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', state.theme);
      this.save();
    },

    toggleTheme: function () {
      this.setTheme(state.theme === 'dark' ? 'light' : 'dark');
    },

    setLastActive: function (type, id, title) {
      state.lastActiveItem = { type: type, id: id, title: title };
      state.lastVisitedHash = type === 'lab' ? '#/lab/' + id : '#/lesson/' + id;
      this.save(true);
    },

    isLessonComplete: function (lessonId) {
      return Boolean(state.completedLessons && state.completedLessons[lessonId]);
    },

    toggleLessonComplete: function (lessonId) {
      if (state.completedLessons[lessonId]) {
        delete state.completedLessons[lessonId];
      } else {
        state.completedLessons[lessonId] = { completedAt: new Date().toISOString() };
        this.recordStudyToday();
      }
      this.save();
      return this.isLessonComplete(lessonId);
    },

    saveQuizScore: function (lessonId, score, total) {
      var prev = state.quizScores[lessonId];
      var best = prev ? Math.max(prev.bestScore || 0, score) : score;
      state.quizScores[lessonId] = {
        score: score,
        total: total,
        bestScore: best,
        updatedAt: new Date().toISOString()
      };
      this.recordStudyToday();
      this.save();
    },

    getLabCheckedSteps: function (labId) {
      return state.labSteps[labId] || {};
    },

    isLabComplete: function (labId) {
      return Boolean(state.completedLabs && state.completedLabs[labId]);
    },

    toggleLabStep: function (labId, stepId, totalSteps) {
      if (!state.labSteps[labId]) state.labSteps[labId] = {};
      if (state.labSteps[labId][stepId]) {
        delete state.labSteps[labId][stepId];
      } else {
        state.labSteps[labId][stepId] = true;
      }
      var checkedCount = Object.keys(state.labSteps[labId]).length;
      if (totalSteps > 0 && checkedCount >= totalSteps) {
        state.completedLabs[labId] = { completedAt: new Date().toISOString() };
      }
      this.recordStudyToday();
      this.save();
    },

    toggleLabComplete: function (labId) {
      if (state.completedLabs[labId]) {
        delete state.completedLabs[labId];
      } else {
        state.completedLabs[labId] = { completedAt: new Date().toISOString() };
        this.recordStudyToday();
      }
      this.save();
      return this.isLabComplete(labId);
    },

    markIOSChallenge: function (challengeId) {
      if (!state.iosChallenges[challengeId]) {
        state.iosChallenges[challengeId] = true;
        this.recordStudyToday();
        this.save();
        return true;
      }
      return false;
    },

    incrementSubnetSolved: function () {
      state.subnetSolvedCount = (state.subnetSolvedCount || 0) + 1;
      this.recordStudyToday();
      this.save();
    },

    isCcnaDone: function (ccnaId) {
      return Boolean(state.completedCcna && state.completedCcna[ccnaId]);
    },

    toggleCcnaDone: function (ccnaId) {
      if (!state.completedCcna) state.completedCcna = {};
      if (state.completedCcna[ccnaId]) {
        delete state.completedCcna[ccnaId];
      } else {
        state.completedCcna[ccnaId] = { completedAt: new Date().toISOString() };
        this.recordStudyToday();
      }
      this.save();
      return this.isCcnaDone(ccnaId);
    },

    saveCcnaQuizScore: function (ccnaId, score, total) {
      if (!state.ccnaQuizScores) state.ccnaQuizScores = {};
      var prev = state.ccnaQuizScores[ccnaId];
      var best = prev ? Math.max(prev.bestScore || 0, score) : score;
      state.ccnaQuizScores[ccnaId] = {
        score: score,
        total: total,
        bestScore: best,
        updatedAt: new Date().toISOString()
      };
      this.recordStudyToday();
      this.save();
    },

    saveNote: function (itemId, text) {
      state.notes[itemId] = text || '';
      this.save();
    },

    getNote: function (itemId) {
      return state.notes[itemId] || '';
    },

    getStats: function (totalLessons, totalLabs) {
      var lessonsDone = Object.keys(state.completedLessons || {}).length;
      var labsDone = Object.keys(state.completedLabs || {}).length;
      var ccnaDone = Object.keys(state.completedCcna || {}).length;
      var quizzesPassed = Object.keys(state.quizScores || {}).filter(function (k) {
        var q = state.quizScores[k];
        return q && q.total > 0 && (q.bestScore / q.total) >= 0.6;
      }).length;
      var ccnaQuizzesPassed = Object.keys(state.ccnaQuizScores || {}).filter(function (k) {
        var q = state.ccnaQuizScores[k];
        return q && q.total > 0 && (q.bestScore / q.total) >= 0.6;
      }).length;
      var iosDone = Object.keys(state.iosChallenges || {}).length;
      var subnetCount = state.subnetSolvedCount || 0;

      var xp =
        lessonsDone * 100 +
        labsDone * 150 +
        ccnaDone * 40 +
        quizzesPassed * 50 +
        ccnaQuizzesPassed * 25 +
        iosDone * 80 +
        subnetCount * 20;

      var ranks = [
        { min: 0, title: 'Tân binh Cắm Cáp', next: 500 },
        { min: 500, title: 'Học việc Switch & VLAN', next: 1200 },
        { min: 1200, title: 'Kỹ thuật viên Định tuyến OSPF', next: 2200 },
        { min: 2200, title: 'Chuyên gia Packet Tracer', next: 3200 },
        { min: 3200, title: 'Kỹ sư Hạ tầng & CCNA Pro', next: null }
      ];

      var rank = ranks[0];
      for (var i = ranks.length - 1; i >= 0; i--) {
        if (xp >= ranks[i].min) {
          rank = ranks[i];
          break;
        }
      }

      var totalUnits = (totalLessons || 16) + (totalLabs || 13);
      var doneUnits = lessonsDone + labsDone;
      var overallPercent = totalUnits > 0 ? Math.min(100, Math.round((doneUnits / totalUnits) * 100)) : 0;

      return {
        lessonsDone: lessonsDone,
        labsDone: labsDone,
        ccnaDone: ccnaDone,
        totalLessons: totalLessons || 16,
        totalLabs: totalLabs || 13,
        overallPercent: overallPercent,
        xp: xp,
        rankTitle: rank.title,
        nextRankXp: rank.next,
        quizzesPassed: quizzesPassed,
        ccnaQuizzesPassed: ccnaQuizzesPassed,
        iosDone: iosDone,
        subnetCount: subnetCount,
        streak: this.getStreak()
      };
    },

    exportJSON: function () {
      var dataStr = JSON.stringify(state, null, 2);
      var blob = new Blob([dataStr], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'trtran-netengineer-progress-' + activeUserId + '-' + todayStr() + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    importJSON: function (jsonText) {
      var parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== 'object') {
        throw new Error('File JSON không hợp lệ.');
      }
      state = mergeDeep(cloneDefault(), parsed);
      document.documentElement.setAttribute('data-theme', state.theme || 'light');
      this.save();
      return state;
    },

    resetAll: function () {
      state = cloneDefault();
      document.documentElement.setAttribute('data-theme', state.theme);
      this.save();
      return state;
    }
  };

  window.NetEng.State = State;
})();
