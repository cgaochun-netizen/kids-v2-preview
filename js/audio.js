/* =========================================================================
   Kids English v2 · 发音引擎（本地 MP3 优先 → 有道 → 浏览器 SpeechSynthesis）
   + 音效（叮咚/答对/答错）+ 录音回放对比 & 浏览器端轻量化跟读评分
========================================================================= */
(function () {
  const player = new Audio();
  player.preload = 'auto';

  let audioCtx = null;
  function ensureCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function beep(freq, dur = 0.14, type = 'sine', vol = 0.12, delay = 0) {
    if (!window.KidsStore?.state?.sfxEnabled) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function sfxCorrect() {
    beep(523.25, 0.12, 'triangle', 0.14, 0);
    beep(659.25, 0.12, 'triangle', 0.14, 0.09);
    beep(783.99, 0.22, 'triangle', 0.16, 0.18);
  }

  function sfxWrong() {
    beep(240, 0.16, 'sawtooth', 0.06, 0);
    beep(190, 0.22, 'sawtooth', 0.06, 0.11);
  }

  function sfxPop() {
    beep(620, 0.07, 'sine', 0.08, 0);
  }

  function sfxCelebrate() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => beep(f, 0.18, 'triangle', 0.15, i * 0.09));
  }

  function playUrl(url, rate = 1.0) {
    return new Promise((resolve, reject) => {
      try {
        player.pause();
        player.src = url;
        player.playbackRate = Math.max(0.6, Math.min(1.5, rate));
        player.onended = () => resolve(true);
        player.onerror = () => reject(new Error('load failed'));
        const p = player.play();
        if (p && p.catch) p.catch(reject);
      } catch (e) {
        reject(e);
      }
    });
  }

  function speakBrowser(text, accent = 'us', rate = 1.0) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window)) return resolve(false);
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = accent === 'uk' ? 'en-GB' : 'en-US';
        u.rate = Math.max(0.6, Math.min(1.3, rate * 0.92));
        u.onend = () => resolve(true);
        u.onerror = () => resolve(false);
        window.speechSynthesis.speak(u);
      } catch (_) {
        resolve(false);
      }
    });
  }

  function youdaoUrl(text, accent = 'us') {
    const type = accent === 'uk' ? 1 : 2;
    return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=${type}`;
  }

  async function speakWord(wordObj, opts = {}) {
    if (!wordObj) return;
    const text = typeof wordObj === 'string' ? wordObj : wordObj.word;
    const slug = typeof wordObj === 'string'
      ? wordObj.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
      : wordObj.slug;
    const accent = opts.accent || window.KidsStore?.state?.accent || 'us';
    const rate = opts.rate || window.KidsStore?.state?.rate || 1.0;

    const manifest = window.KIDS_AUDIO_MANIFEST || {};
    const localWord = manifest.words?.[accent]?.[slug];
    if (localWord) {
      try { await playUrl(localWord + '?v=kids2', rate); return; } catch (_) {}
    }
    try { await playUrl(youdaoUrl(text, accent), rate); return; } catch (_) {}
    await speakBrowser(text, accent, rate);
  }

  async function speakText(text, opts = {}) {
    if (!text) return;
    const accent = opts.accent || window.KidsStore?.state?.accent || 'us';
    const rate = opts.rate || window.KidsStore?.state?.rate || 1.0;
    const manifest = window.KIDS_AUDIO_MANIFEST || {};
    if (opts.storyId && typeof opts.lineIdx === 'number') {
      const key = `${opts.storyId}_${opts.lineIdx}`;
      const localStory = manifest.stories?.[accent]?.[key];
      if (localStory) {
        try { await playUrl(localStory + '?v=kids2', rate); return; } catch (_) {}
      }
    }
    if (text.length <= 60) {
      try { await playUrl(youdaoUrl(text, accent), rate); return; } catch (_) {}
    }
    await speakBrowser(text, accent, rate);
  }

  function stopAll() {
    try { player.pause(); } catch (_) {}
    try { window.speechSynthesis?.cancel(); } catch (_) {}
  }

  /* ---- 录音 & 轻量语音识别打分 ---- */
  let mediaRecorder = null;
  let recChunks = [];
  let lastRecUrl = null;
  let recognition = null;
  let isRecording = false;

  async function startRecording(targetText, onResult) {
    if (isRecording) {
      stopRecording();
      return;
    }
    stopAll();
    recChunks = [];
    let heard = '';

    // 尝试开启 SpeechRecognition 做真实匹配（绝不假打分！）
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        recognition = new SR();
        recognition.lang = (window.KidsStore?.state?.accent === 'uk') ? 'en-GB' : 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 3;
        recognition.onresult = (ev) => {
          const alts = Array.from(ev.results[0] || []).map((r) => r.transcript.toLowerCase().trim());
          heard = alts[0] || '';
          const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
          const tgt = norm(targetText);
          let stars = 0;
          if (alts.some((a) => norm(a) === tgt)) stars = 3;
          else if (alts.some((a) => norm(a).includes(tgt) || tgt.includes(norm(a)))) stars = 2;
          else if (heard) stars = 1;
          onResult && onResult({ type: 'score', heard, stars });
        };
        recognition.onerror = () => {};
        recognition.start();
      } catch (_) {}
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      isRecording = true;
      setTimeout(() => {
        if (isRecording) stopRecording();
        onResult && onResult({ type: 'nomic', message: '当前环境不支持录音，已为你保留跟读练习' });
      }, 2500);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recChunks.length) {
          if (lastRecUrl) URL.revokeObjectURL(lastRecUrl);
          lastRecUrl = URL.createObjectURL(new Blob(recChunks, { type: 'audio/webm' }));
          onResult && onResult({ type: 'saved', url: lastRecUrl });
        }
        isRecording = false;
      };
      mediaRecorder.start();
      isRecording = true;
      onResult && onResult({ type: 'started' });
    } catch (_) {
      onResult && onResult({ type: 'nomic', message: '未开启麦克风权限，先点“听原声”大声跟读吧！' });
    }
  }

  function stopRecording() {
    isRecording = false;
    try { recognition?.stop(); } catch (_) {}
    try { if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop(); } catch (_) {}
  }

  function playLastRecording() {
    if (!lastRecUrl) return false;
    playUrl(lastRecUrl, 1.0).catch(() => {});
    return true;
  }

  window.KidsAudio = {
    speakWord,
    speakText,
    stopAll,
    sfxCorrect,
    sfxWrong,
    sfxPop,
    sfxCelebrate,
    startRecording,
    stopRecording,
    playLastRecording,
    get hasRecording() { return Boolean(lastRecUrl); },
    get isRecording() { return isRecording; },
  };
})();
