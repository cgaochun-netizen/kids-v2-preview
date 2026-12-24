/* =========================================================================
   Kids English v2 · 4 大趣味游戏模式（全站零 Emoji，全圆润矢量图标 + 立体积木）
========================================================================= */
(function () {
  const I = () => window.KidsIcons;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderVisual(word, size = 'md') {
    if (word.image) return `<img src="${word.image}" alt="${word.word}" loading="lazy">`;
    return I().wordBlock(word, size);
  }

  /* ---- 1. 看词选图 ---- */
  function startPicQuiz(container, footEl, pool, allWords, onFinish) {
    const questions = shuffle(pool).slice(0, Math.min(8, pool.length));
    let idx = 0;
    let score = 0;
    let locked = false;

    function draw() {
      if (idx >= questions.length) {
        window.KidsAudio.sfxCelebrate();
        container.innerHTML = `
          <div class="learn-card" style="margin-top:24px;padding:30px 20px;">
            <div style="margin-bottom:10px;">${I().ui('trophy', 'xl')}</div>
            <div class="learn-word" style="font-size:26px;">太棒啦，闯关成功！</div>
            <div class="learn-pos-cn">答对 ${score} / ${questions.length} 题，已自动记入成长词库</div>
            <button id="gDoneBtn" class="btn-big-pill btn-learn" style="width:100%;margin-top:16px;">完成并返回</button>
          </div>`;
        footEl.innerHTML = '';
        container.querySelector('#gDoneBtn').onclick = onFinish;
        return;
      }
      locked = false;
      const target = questions[idx];
      window.KidsStore.markSeen(target.id);
      const distractors = shuffle(allWords.filter((w) => w.id !== target.id)).slice(0, 3);
      const options = shuffle([target, ...distractors]);

      container.innerHTML = `
        <div style="text-align:center;margin-bottom:6px;font-size:12.5px;font-weight:800;color:#96A1B8;">第 ${idx + 1} / ${questions.length} 题 · 听音看词选对图片</div>
        <div class="learn-card" style="padding:18px 14px;">
          <div class="learn-word" style="font-size:34px;">${target.word}</div>
          <button id="pqSpeak" class="ipa-chip" style="margin-top:8px;">${I().ui('speaker', 'sm')}<span>${target.ipa || '点我听发音'}</span></button>
          <div class="quiz-options-grid">
            ${options.map((o) => `
              <button class="quiz-pic-opt" data-id="${o.id}">
                ${renderVisual(o, 'sm')}
              </button>`).join('')}
          </div>
          <div id="pqFb" style="margin-top:12px;font-size:14.5px;font-weight:800;min-height:22px;color:#5D6A85;"></div>
        </div>`;
      footEl.innerHTML = `<button id="pqSkip" class="btn-big-pill" style="width:100%;background:#F5ECDB;color:#5D6A85;border-bottom:4px solid #E2D4BA;">跳过这题</button>`;
      footEl.querySelector('#pqSkip').onclick = () => { idx++; draw(); };

      container.querySelector('#pqSpeak').onclick = () => window.KidsAudio.speakWord(target);
      window.KidsAudio.speakWord(target);

      container.querySelectorAll('.quiz-pic-opt').forEach((btn) => {
        btn.onclick = () => {
          if (locked) return;
          const fb = container.querySelector('#pqFb');
          if (btn.dataset.id === target.id) {
            locked = true;
            score++;
            btn.classList.add('correct');
            window.KidsAudio.sfxCorrect();
            window.KidsStore.recordQuizResult(target.id, true);
            fb.style.color = '#129A60';
            fb.textContent = `答对啦！${target.word} = ${target.cn}`;
            setTimeout(() => { idx++; draw(); }, 750);
          } else {
            btn.classList.add('wrong');
            window.KidsAudio.sfxWrong();
            window.KidsStore.recordQuizResult(target.id, false);
            fb.style.color = '#DE4462';
            fb.textContent = `再找找看！${target.word} 是“${target.cn}”哦`;
            setTimeout(() => btn.classList.remove('wrong'), 420);
          }
        };
      });
    }
    draw();
  }

  /* ---- 2. 配对消除 ---- */
  function startMatchGame(container, footEl, pool, onFinish) {
    const picks = shuffle(pool).slice(0, Math.min(5, pool.length));
    let selected = null;
    let matchedCount = 0;

    const tiles = shuffle(
      picks.flatMap((w) => [
        { key: w.id, side: 'en', label: w.word, word: w },
        { key: w.id, side: 'cn', label: w.cn, word: w },
      ])
    );

    container.innerHTML = `
      <div style="text-align:center;margin-bottom:8px;font-size:13px;font-weight:800;color:#5D6A85;">点一个英文和对应的中文，全部消掉就通关！</div>
      <div class="match-grid">
        ${tiles.map((t, i) => `
          <button class="match-tile" data-idx="${i}" data-key="${t.key}" data-side="${t.side}">${t.label}</button>
        `).join('')}
      </div>
      <div id="matchFb" style="text-align:center;margin-top:16px;font-size:14.5px;font-weight:800;color:#129A60;">已消除 0 / ${picks.length} 对</div>`;
    footEl.innerHTML = `<button id="mRestart" class="btn-big-pill" style="width:100%;background:#F5ECDB;color:#5D6A85;border-bottom:4px solid #E2D4BA;">换一组重玩</button>`;
    footEl.querySelector('#mRestart').onclick = () => startMatchGame(container, footEl, pool, onFinish);

    container.querySelectorAll('.match-tile').forEach((btn) => {
      btn.onclick = () => {
        if (btn.classList.contains('matched')) return;
        const t = tiles[Number(btn.dataset.idx)];
        if (t.side === 'en') window.KidsAudio.speakWord(t.word);
        else window.KidsAudio.sfxPop();

        if (!selected) {
          selected = btn;
          btn.classList.add('selected');
          return;
        }
        if (selected === btn) {
          btn.classList.remove('selected');
          selected = null;
          return;
        }
        if (selected.dataset.key === btn.dataset.key && selected.dataset.side !== btn.dataset.side) {
          selected.classList.remove('selected');
          selected.classList.add('matched');
          btn.classList.add('matched');
          matchedCount++;
          window.KidsAudio.sfxCorrect();
          window.KidsStore.recordQuizResult(t.word.id, true);
          selected = null;
          container.querySelector('#matchFb').textContent = `已消除 ${matchedCount} / ${picks.length} 对`;
          if (matchedCount === picks.length) {
            setTimeout(() => {
              window.KidsAudio.sfxCelebrate();
              container.innerHTML = `
                <div class="learn-card" style="margin-top:24px;padding:30px 20px;">
                  <div style="margin-bottom:10px;">${I().ui('party', 'xl')}</div>
                  <div class="learn-word" style="font-size:26px;">全部配对成功！</div>
                  <div class="learn-pos-cn">又牢牢记住 ${picks.length} 个单词啦</div>
                  <div class="cta-pair" style="width:100%;margin-top:16px;">
                    <button id="mAgain" class="btn-big-pill btn-review">再玩一组</button>
                    <button id="mDone" class="btn-big-pill btn-learn">返回首页</button>
                  </div>
                </div>`;
              footEl.innerHTML = '';
              container.querySelector('#mAgain').onclick = () => startMatchGame(container, footEl, pool, onFinish);
              container.querySelector('#mDone').onclick = onFinish;
            }, 420);
          }
        } else {
          const prev = selected;
          selected = null;
          prev.classList.remove('selected');
          prev.classList.add('wrong');
          btn.classList.add('wrong');
          window.KidsAudio.sfxWrong();
          setTimeout(() => {
            prev.classList.remove('wrong');
            btn.classList.remove('wrong');
          }, 360);
        }
      };
    });
  }

  /* ---- 3. 拼写填空 ---- */
  function startSpellGame(container, footEl, pool, onFinish) {
    const simplePool = pool.filter((w) => /^[a-zA-Z]{2,8}$/.test(w.word));
    const list = shuffle(simplePool.length ? simplePool : pool).slice(0, Math.min(6, pool.length));
    let idx = 0;
    let score = 0;

    function draw() {
      if (idx >= list.length) {
        window.KidsAudio.sfxCelebrate();
        container.innerHTML = `
          <div class="learn-card" style="margin-top:24px;padding:30px 20px;">
            <div style="margin-bottom:10px;">${I().ui('trophy', 'xl')}</div>
            <div class="learn-word" style="font-size:26px;">拼写小达人！</div>
            <div class="learn-pos-cn">完成了 ${score} / ${list.length} 个单词拼写</div>
            <button id="spDone" class="btn-big-pill btn-learn" style="width:100%;margin-top:16px;">返回首页</button>
          </div>`;
        footEl.innerHTML = '';
        container.querySelector('#spDone').onclick = onFinish;
        return;
      }

      const target = list[idx];
      const letters = target.word.toLowerCase().split('');
      const extras = 'aeioustrlnpcdm'.split('').filter((ch) => !letters.includes(ch));
      const bank = shuffle([...letters, ...shuffle(extras).slice(0, Math.min(3, Math.max(1, 8 - letters.length)))]);
      const chosen = [];

      function renderSpell() {
        container.innerHTML = `
          <div style="text-align:center;margin-bottom:6px;font-size:12.5px;font-weight:800;color:#96A1B8;">第 ${idx + 1} / ${list.length} 题 · 看图拼单词</div>
          <div class="learn-card" style="padding:18px 14px;">
            <div class="learn-media" style="width:142px;height:142px;margin-bottom:10px;" id="spMedia">
              ${renderVisual(target, 'sm')}
            </div>
            <div class="learn-pos-cn" style="margin-bottom:6px;font-size:18px;color:#2B344E;">${target.cn}</div>
            <button id="spHear" class="ipa-chip">${I().ui('speaker', 'sm')}<span>听发音提示</span></button>
            <div class="spell-slots">
              ${letters.map((_, i) => `<div class="spell-slot ${chosen[i] ? 'filled' : ''}">${chosen[i] ? chosen[i].ch : ''}</div>`).join('')}
            </div>
            <div class="spell-bank">
              ${bank.map((ch, bi) => `<button class="letter-key ${chosen.some((c) => c.bi === bi) ? 'used' : ''}" data-bi="${bi}">${ch}</button>`).join('')}
            </div>
            <div id="spFb" style="font-size:14.5px;font-weight:800;min-height:20px;"></div>
          </div>`;
        footEl.innerHTML = `
          <div class="cta-pair">
            <button id="spBack" class="btn-big-pill" style="background:#F5ECDB;color:#5D6A85;border-bottom:4px solid #E2D4BA;">退格重选</button>
            <button id="spSkip" class="btn-big-pill" style="background:#FFF3CC;color:#9C6400;border-bottom:4px solid #F0C45C;">跳过看答案</button>
          </div>`;

        container.querySelector('#spHear').onclick = () => window.KidsAudio.speakWord(target);
        container.querySelector('#spMedia').onclick = () => window.KidsAudio.speakWord(target);
        footEl.querySelector('#spBack').onclick = () => { chosen.pop(); renderSpell(); };
        footEl.querySelector('#spSkip').onclick = () => { window.KidsAudio.speakWord(target); idx++; draw(); };

        container.querySelectorAll('.letter-key').forEach((btn) => {
          btn.onclick = () => {
            if (chosen.length >= letters.length) return;
            const bi = Number(btn.dataset.bi);
            chosen.push({ bi, ch: bank[bi] });
            window.KidsAudio.sfxPop();
            renderSpell();
            if (chosen.length === letters.length) {
              const attempt = chosen.map((c) => c.ch).join('');
              const slots = container.querySelectorAll('.spell-slot');
              const fb = container.querySelector('#spFb');
              if (attempt === target.word.toLowerCase()) {
                score++;
                slots.forEach((s) => s.classList.add('ok'));
                fb.style.color = '#129A60';
                fb.textContent = `拼对啦！${target.word}`;
                window.KidsAudio.sfxCorrect();
                window.KidsAudio.speakWord(target);
                window.KidsStore.recordQuizResult(target.id, true);
                setTimeout(() => { idx++; draw(); }, 950);
              } else {
                slots.forEach((s) => s.classList.add('bad'));
                fb.style.color = '#DE4462';
                fb.textContent = '差一点点，再试一次哦';
                window.KidsAudio.sfxWrong();
                window.KidsStore.recordQuizResult(target.id, false);
                setTimeout(() => { chosen.length = 0; renderSpell(); }, 720);
              }
            }
          };
        });
      }
      window.KidsAudio.speakWord(target);
      renderSpell();
    }
    draw();
  }

  /* ---- 4. 卡片快刷认读 ---- */
  function startFlashcards(container, footEl, pool, onFinish) {
    const list = shuffle(pool).slice(0, Math.min(12, pool.length));
    let idx = 0;
    let revealed = false;

    function draw() {
      if (idx >= list.length) {
        window.KidsAudio.sfxCelebrate();
        container.innerHTML = `
          <div class="learn-card" style="margin-top:24px;padding:30px 20px;">
            <div style="margin-bottom:10px;">${I().ui('party', 'xl')}</div>
            <div class="learn-word" style="font-size:26px;">卡片认读完成！</div>
            <div class="learn-pos-cn">刚才刷了 ${list.length} 张单词卡</div>
            <button id="fcDone" class="btn-big-pill btn-learn" style="width:100%;margin-top:16px;">返回</button>
          </div>`;
        footEl.innerHTML = '';
        container.querySelector('#fcDone').onclick = onFinish;
        return;
      }
      const w = list[idx];
      window.KidsStore.markSeen(w.id);
      container.innerHTML = `
        <div style="text-align:center;margin-bottom:8px;font-size:12.5px;font-weight:800;color:#96A1B8;">${idx + 1} / ${list.length} · 点击卡片翻转看中文</div>
        <div class="learn-card" id="fcCard" style="min-height:360px;justify-content:center;cursor:pointer;">
          <div class="learn-media" style="width:190px;height:190px;">
            ${renderVisual(w, 'lg')}
          </div>
          <div class="learn-word">${w.word}</div>
          <button id="fcSpeak" class="ipa-chip" style="margin-top:8px;">${I().ui('speaker', 'sm')}<span>${w.ipa || '听发音'}</span></button>
          <div style="margin-top:8px;min-height:36px;">
            ${revealed
              ? `<div style="font-size:21px;font-weight:800;color:#129A60;">${w.cn}</div><div style="font-size:12.5px;color:#96A1B8;margin-top:3px;">${w.exEn}</div>`
              : `<div style="font-size:13.5px;color:#96A1B8;font-weight:700;">点一下翻开中文意思</div>`}
          </div>
        </div>`;
      footEl.innerHTML = `
        <div class="cta-pair">
          <button id="fcForget" class="btn-big-pill" style="background:#FFE7EC;color:#DE4462;border-bottom:4px solid #F6B9C7;">${I().ui('oops', 'sm')}<span>还不熟</span></button>
          <button id="fcKnow" class="btn-big-pill btn-review">${I().ui('smile', 'sm')}<span>记住了</span></button>
        </div>`;

      window.KidsAudio.speakWord(w);
      container.querySelector('#fcSpeak').onclick = (e) => { e.stopPropagation(); window.KidsAudio.speakWord(w); };
      container.querySelector('#fcCard').onclick = () => { revealed = !revealed; window.KidsAudio.sfxPop(); draw(); };
      footEl.querySelector('#fcForget').onclick = () => { window.KidsStore.recordQuizResult(w.id, false); revealed = false; idx++; draw(); };
      footEl.querySelector('#fcKnow').onclick = () => { window.KidsStore.recordQuizResult(w.id, true); window.KidsAudio.sfxCorrect(); revealed = false; idx++; draw(); };
    }
    draw();
  }

  window.KidsGames = { startPicQuiz, startMatchGame, startSpellGame, startFlashcards };
})();
