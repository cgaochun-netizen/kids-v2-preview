/* =========================================================================
   Kids English v2 · 本地进度、艾宾浩斯间隔复习 & 终身词库状态管理
   - Seen (见过) / Learned (学过) / Mastered (记住)
   - Ebbinghaus intervals: [0, 1, 2, 4, 7, 15, 30] days
========================================================================= */
(function () {
  const STORE_KEY = 'echo_kids_v2_state_v1';
  const INTERVAL_DAYS = [0, 1, 2, 4, 7, 15, 30];

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function defaultState() {
    return {
      currentBookId: 'k_l1',
      dailyGoal: 10,
      accent: 'us',       // 'us' | 'uk'
      rate: 1.0,
      sfxEnabled: true,
      autoSpeak: true,
      streak: 1,
      lastActiveDay: todayStr(),
      todayLearnedIds: [],
      todayReviewedIds: [],
      // wordId -> { status: 'seen'|'learned'|'mastered', stage: 0..6, nextReview: ts, correct: 0, wrong: 0, seenAt: ts }
      words: {},
    };
  }

  let state = defaultState();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = Object.assign(defaultState(), parsed);
      state.words = parsed.words || {};
    }
  } catch (_) {}

  // Rollover daily stats if day changed
  const today = todayStr();
  if (state.lastActiveDay !== today) {
    const prev = new Date(state.lastActiveDay);
    const cur = new Date(today);
    const diffDays = Math.round((cur - prev) / 86400000);
    state.streak = diffDays === 1 ? (state.streak || 0) + 1 : 1;
    state.lastActiveDay = today;
    state.todayLearnedIds = [];
    state.todayReviewedIds = [];
    save();
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getWordRec(id) {
    return state.words[id] || null;
  }

  function markSeen(id) {
    const rec = state.words[id];
    if (!rec) {
      state.words[id] = {
        status: 'seen',
        stage: 0,
        nextReview: Date.now(),
        correct: 0,
        wrong: 0,
        seenAt: Date.now(),
      };
      save();
    }
  }

  function markLearned(id) {
    const now = Date.now();
    const rec = state.words[id] || { stage: 0, correct: 0, wrong: 0, seenAt: now };
    if (rec.status !== 'mastered') rec.status = 'learned';
    rec.stage = Math.max(rec.stage || 0, 1);
    rec.nextReview = now + INTERVAL_DAYS[Math.min(rec.stage, INTERVAL_DAYS.length - 1)] * 86400000;
    state.words[id] = rec;
    if (!state.todayLearnedIds.includes(id)) state.todayLearnedIds.push(id);
    save();
  }

  function recordQuizResult(id, isCorrect) {
    const now = Date.now();
    const rec = state.words[id] || { status: 'seen', stage: 0, correct: 0, wrong: 0, seenAt: now };
    if (isCorrect) {
      rec.correct = (rec.correct || 0) + 1;
      rec.stage = Math.min((rec.stage || 0) + 1, INTERVAL_DAYS.length - 1);
      rec.status = rec.stage >= 2 || rec.correct >= 2 ? 'mastered' : 'learned';
      rec.nextReview = now + INTERVAL_DAYS[rec.stage] * 86400000;
    } else {
      rec.wrong = (rec.wrong || 0) + 1;
      rec.stage = 0;
      rec.status = 'learned';
      rec.nextReview = now + 60 * 1000; // 1 min later review
    }
    state.words[id] = rec;
    if (!state.todayReviewedIds.includes(id)) state.todayReviewedIds.push(id);
    save();
  }

  function getDueReviewIds(bookWordIds) {
    const now = Date.now();
    return bookWordIds.filter((id) => {
      const r = state.words[id];
      return r && (r.status === 'learned' || r.status === 'mastered') && r.nextReview <= now;
    });
  }

  function getNewWordIds(bookWordIds) {
    return bookWordIds.filter((id) => {
      const r = state.words[id];
      return !r || r.status === 'seen';
    });
  }

  function getCountsByStatus() {
    const seen = [];
    const learned = [];
    const mastered = [];
    Object.entries(state.words).forEach(([id, rec]) => {
      seen.push(id);
      if (rec.status === 'learned' || rec.status === 'mastered') learned.push(id);
      if (rec.status === 'mastered') mastered.push(id);
    });
    return { seen, learned, mastered };
  }

  function resetAll() {
    state = defaultState();
    save();
  }

  window.KidsStore = {
    get state() { return state; },
    save,
    getWordRec,
    markSeen,
    markLearned,
    recordQuizResult,
    getDueReviewIds,
    getNewWordIds,
    getCountsByStatus,
    resetAll,
  };
})();
