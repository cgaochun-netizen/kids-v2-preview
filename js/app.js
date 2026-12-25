/* =========================================================================
   回声小乐园 · 主应用控制器（暖阳绘本风 + 儿童童声 + 全站零 Emoji）
   4 Tab: 背单词 (learn) / 单词卡 (cards) / 读短文 (stories) / 词库 (bank)
========================================================================= */
(function () {
  const DATA = window.KIDS_DATA;
  const STORIES = window.KIDS_STORIES || [];
  const I = () => window.KidsIcons;
  const wordsById = {};
  DATA.words.forEach((w) => { wordsById[w.id] = w; });

  const SCENE_META = {
    cooking: { short: '厨房', title: '烹饪区 · Cooking area', img: 'assets/scenes/cooking.jpg', hotspots: { fridge: [10, 32], carrot: [26, 39], knife: [30, 72], pot: [47, 32], pan: [67, 37], stove: [55, 62], oven: [55, 86], sink: [87, 70] } },
    living: { short: '客厅', title: '温馨客厅 · Living room', img: 'assets/scenes/living.jpg', hotspots: { family: [50, 34], fan: [12, 25], grandfather: [37, 56], grandmother: [64, 56], trousers: [88, 39], noodles: [26, 89], 'orange juice': [51, 90], apple: [74, 89] } },
    study: { short: '书桌', title: '书桌才艺角 · Study corner', img: 'assets/scenes/study.jpg', hotspots: { violin: [15, 45], robot: [36, 16], small: [62, 33], big: [84, 48], crayon: [22, 89], 'coloured pencil': [53, 90], rubber: [82, 89] } },
    park: { short: '公园', title: '阳光公园 · Sunny park', img: 'assets/scenes/park.jpg', hotspots: { bird: [29, 14], fly: [68, 34], bike: [22, 34], run: [18, 63], frog: [48, 47], jump: [84, 25], fish: [53, 91], swim: [79, 89] } },
  };

  let activeTab = 'learn';
  let activeThemeFilter = 'all';
  let selectedThemeId = null;
  let activeStoryCat = 'routine';
  let activeBankTab = 'seen';
  let toastTimer = null;

  const $ = (sel) => document.querySelector(sel);

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
  }

  function getCurrentBook() {
    return DATA.books.find((b) => b.id === window.KidsStore.state.currentBookId) || DATA.books[0];
  }

  function getBookWords(book) {
    return book.wordIds.map((id) => wordsById[id]).filter(Boolean);
  }

  function renderVisual(w, size = 'md') {
    if (w.image) return `<img src="${w.image}" alt="${w.word}" loading="lazy">`;
    return I().wordBlock(w, size);
  }

  function renderBookBadge(book) {
    if (book.id.startsWith('t_')) {
      const tid = book.id.slice(2);
      return I().themeIcon(tid);
    }
    return `<span>${book.badge}</span>`;
  }

  function updateAccentBtn() {
    const acc = window.KidsStore.state.accent;
    const btn = $('#accentToggle');
    if (btn) {
      btn.innerHTML = acc === 'uk'
        ? `${I().ui('flagUK')}<span>英音</span>`
        : `${I().ui('flagUS')}<span>美音</span>`;
    }
  }

  /* ==================== Tab 切换 ==================== */
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.tab-view').forEach((v) => v.classList.toggle('active', v.id === `view-${tab}`));
    document.querySelectorAll('.tab-item').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    const titleMap = {
      learn: '背单词',
      cards: selectedThemeId ? (DATA.themes.find((t) => t.id === selectedThemeId)?.titleCn || '单词卡') : '单词卡',
      stories: '读短文',
      bank: '成长词库',
    };
    $('#topbarTitle').textContent = titleMap[tab] || '回声小乐园';
    const showBack = (tab === 'cards' && selectedThemeId);
    $('#backBtn').classList.toggle('hidden', !showBack);
    $('#brandSlot').classList.toggle('hidden', showBack);
    if (tab === 'learn') renderLearnHome();
    if (tab === 'cards') renderCardsView();
    if (tab === 'stories') renderStoriesView();
    if (tab === 'bank') renderBankView();
    $('.main-scroll').scrollTop = 0;
  }

  /* ==================== Tab 1：背单词 ==================== */
  function renderLearnHome() {
    const book = getCurrentBook();
    const bookWords = getBookWords(book);
    const total = bookWords.length;
    const learnedInBook = book.wordIds.filter((id) => {
      const r = window.KidsStore.getWordRec(id);
      return r && (r.status === 'learned' || r.status === 'mastered');
    }).length;
    const pct = total ? Math.round((learnedInBook / total) * 100) : 0;
    const goal = window.KidsStore.state.dailyGoal || 10;
    const todayLearned = window.KidsStore.state.todayLearnedIds.length;
    const dueIds = window.KidsStore.getDueReviewIds(book.wordIds);
    const remainDays = Math.max(1, Math.ceil(Math.max(0, total - learnedInBook) / goal));

    $('#view-learn').innerHTML = `
      <div class="book-hero-card">
        <div class="book-hero-top">
          <span class="book-hero-label">正在学习 · 回声小乐园</span>
          <button class="switch-book-btn" id="openBookPickerBtn">${I().ui('swap', 'sm')}<span>换书</span></button>
        </div>
        <div class="book-row">
          <div class="book-cover-badge" style="background:${book.color};">
            <small>启蒙词书</small>
            ${renderBookBadge(book)}
          </div>
          <div class="book-info">
            <div class="book-title">${book.title}</div>
            <div class="book-meta">
              <span>共 <b>${total}</b> 词</span>
              <span>·</span>
              <span>每天 ${goal} 词</span>
            </div>
            <div class="book-progress-track">
              <div class="book-progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="book-sub-note">已学 ${learnedInBook}/${total} 词 · 预计 ${remainDays} 天学完</div>
          </div>
        </div>
      </div>

      <div class="today-card">
        <div class="today-stats">
          <div class="stat-box">
            <div class="stat-big">${Math.min(todayLearned, goal)}<span> / ${goal}</span></div>
            <div class="stat-lbl">今日需学习</div>
          </div>
          <div class="stat-box">
            <div class="stat-big">${dueIds.length}</div>
            <div class="stat-lbl">今日需复习</div>
          </div>
        </div>
        <div class="cta-pair">
          <button class="btn-big-pill btn-learn" id="startLearnBtn">开始学习</button>
          <button class="btn-big-pill btn-review ${dueIds.length === 0 ? 'is-empty' : ''}" id="startReviewBtn">
            ${dueIds.length ? `复习 (${dueIds.length})` : '智能复习'}
          </button>
        </div>
      </div>

      <div class="section-head">
        <h3>趣味练习乐园</h3>
        <small>边玩边记更牢固</small>
      </div>
      <div class="modes-grid">
        <button class="mode-card m-pic" data-game="pic">
          <div>
            <div class="mode-card-title">看词选图</div>
            <div class="mode-card-sub">听音辨义</div>
          </div>
          <div class="mode-card-ico">${I().ui('pic')}</div>
        </button>
        <button class="mode-card m-match" data-game="match">
          <div>
            <div class="mode-card-title">配对消除</div>
            <div class="mode-card-sub">中英连连消</div>
          </div>
          <div class="mode-card-ico">${I().ui('match')}</div>
        </button>
        <button class="mode-card m-flash" data-game="flash">
          <div>
            <div class="mode-card-title">卡片认读</div>
            <div class="mode-card-sub">快刷自测</div>
          </div>
          <div class="mode-card-ico">${I().ui('flash')}</div>
        </button>
        <button class="mode-card m-spell" data-game="spell">
          <div>
            <div class="mode-card-title">听写拼写</div>
            <div class="mode-card-sub">字母填空</div>
          </div>
          <div class="mode-card-ico">${I().ui('spell')}</div>
        </button>
      </div>

      <div class="section-head">
        <h3>独家实景寻宝</h3>
        <small>点击画面听童声拼读</small>
      </div>
      <button class="scene-banner-card" id="openPanoramaBtn">
        <div>
          <span class="scene-banner-tag">自然拼读 + 情景找物</span>
          <div class="scene-banner-title">实景寻宝 · 4 大场景</div>
          <div class="scene-banner-sub">厨房 / 客厅 / 书桌 / 公园，边找边学超有趣</div>
        </div>
        <img class="scene-banner-thumb" src="assets/scenes/cooking.jpg" alt="情景场景">
      </button>
    `;

    $('#openBookPickerBtn').onclick = openBookPicker;
    $('#startLearnBtn').onclick = () => {
      const newIds = window.KidsStore.getNewWordIds(book.wordIds);
      const batchIds = (newIds.length ? newIds : book.wordIds).slice(0, goal);
      openLearnSession(batchIds.map((id) => wordsById[id]).filter(Boolean), `${book.title} · 今日学习`);
    };
    $('#startReviewBtn').onclick = () => {
      const list = (dueIds.length ? dueIds : book.wordIds.filter((id) => window.KidsStore.getWordRec(id))).slice(0, goal);
      if (!list.length) {
        showToast('先点「开始学习」认识新单词吧！');
        return;
      }
      openGameOverlay('pic', list.map((id) => wordsById[id]).filter(Boolean), '智能复习闯关');
    };
    $('#view-learn').querySelectorAll('[data-game]').forEach((btn) => {
      btn.onclick = () => openGameOverlay(btn.dataset.game, bookWords, btn.querySelector('.mode-card-title').textContent);
    });
    $('#openPanoramaBtn').onclick = () => openSceneOverlay('cooking');
  }

  /* ==================== Tab 2：单词卡 ==================== */
  function renderCardsView() {
    if (selectedThemeId) {
      const th = DATA.themes.find((t) => t.id === selectedThemeId);
      if (!th) { selectedThemeId = null; return renderCardsView(); }
      $('#topbarTitle').textContent = th.titleCn;
      $('#backBtn').classList.remove('hidden');
      $('#brandSlot').classList.add('hidden');
      const words = th.wordIds.map((id) => wordsById[id]).filter(Boolean);
      $('#view-cards').innerHTML = `
        <div class="theme-detail-head">
          <div class="theme-detail-head-l">
            <span class="clay-badge" style="width:44px;height:44px;border-radius:14px;">${I().themeIcon(th.id)}</span>
            <div>
              <div class="theme-detail-title">${th.titleEn} ${th.titleCn}</div>
              <div style="font-size:11.5px;color:#96A1B8;font-weight:700;white-space:nowrap;">共 ${words.length} 词 · 点卡听童声</div>
            </div>
          </div>
          <div class="theme-detail-actions">
            ${th.sceneId ? `<button class="mini-chip-btn mint" id="thSceneBtn">实景图</button>` : ''}
            <button class="mini-chip-btn blue" id="thPracticeBtn">去练习</button>
          </div>
        </div>
        <div class="words-2col">
          ${words.map((w) => {
            const rec = window.KidsStore.getWordRec(w.id);
            const isM = rec && rec.status === 'mastered';
            const badge = isM
              ? `<span class="word-tile-mark mastered">已掌握</span>`
              : (w.chunks ? `<span class="word-tile-mark phonics">可拼读</span>` : '');
            return `
              <div class="word-tile ${isM ? 'is-mastered' : ''}" data-wid="${w.id}">
                ${badge}
                <div class="word-tile-media">
                  ${renderVisual(w, 'md')}
                </div>
                <div class="word-tile-en">${w.word}</div>
                <div class="word-tile-cn">${w.cn}</div>
              </div>`;
          }).join('')}
        </div>`;
      if (th.sceneId) $('#thSceneBtn').onclick = () => openSceneOverlay(th.sceneId);
      $('#thPracticeBtn').onclick = () => openGameOverlay('pic', words, `${th.titleCn} · 看词选图`);
      $('#view-cards').querySelectorAll('.word-tile').forEach((el) => {
        el.onclick = () => {
          const w = wordsById[el.dataset.wid];
          if (!w) return;
          window.KidsStore.markSeen(w.id);
          window.KidsAudio.speakWord(w);
          openLearnSession([w], `${th.titleCn} · 单卡精学`);
        };
      });
      return;
    }

    $('#topbarTitle').textContent = '单词卡';
    $('#backBtn').classList.add('hidden');
    $('#brandSlot').classList.remove('hidden');
    let themes = DATA.themes;
    if (activeThemeFilter === 'featured') themes = themes.filter((t) => t.wordIds.some((id) => wordsById[id]?.image));
    if (activeThemeFilter === 'scene') themes = themes.filter((t) => t.sceneId);

    const has3dCount = DATA.themes.filter((t) => t.wordIds.some((id) => wordsById[id]?.image)).length;
    $('#view-cards').innerHTML = `
      <div class="cards-filter-bar">
        <button class="pill-filter ${activeThemeFilter === 'all' ? 'active' : ''}" data-f="all">全部 (${DATA.themes.length})</button>
        <button class="pill-filter ${activeThemeFilter === 'featured' ? 'active' : ''}" data-f="featured">含3D词卡 (${has3dCount})</button>
        <button class="pill-filter ${activeThemeFilter === 'scene' ? 'active' : ''}" data-f="scene">实景寻宝</button>
      </div>
      <div class="themes-grid">
        ${themes.map((th) => {
          const done = th.wordIds.filter((id) => {
            const r = window.KidsStore.getWordRec(id);
            return r && (r.status === 'learned' || r.status === 'mastered');
          }).length;
          return `
            <button class="theme-tile ${th.cover ? '' : 'no-cover'}" data-tid="${th.id}" style="background:${th.bg};">
              ${th.cover
                ? `<img class="theme-tile-img" src="${th.cover}" alt="${th.titleCn}" loading="lazy">`
                : `<div class="theme-tile-art"><div class="clay-badge">${I().themeIcon(th.id)}</div></div>`
              }
              ${th.sceneId ? `<span class="theme-tile-scene-dot">实景</span>` : ''}
              <div class="theme-tile-scrim">
                <span class="theme-tile-name">${th.titleEn}</span>
                <span class="theme-tile-name" style="opacity:0.96;">${th.titleCn}</span>
                <span class="theme-tile-prog">${done}/${th.wordIds.length}</span>
              </div>
            </button>`;
        }).join('')}
      </div>`;

    $('#view-cards').querySelectorAll('.pill-filter').forEach((b) => {
      b.onclick = () => { activeThemeFilter = b.dataset.f; renderCardsView(); };
    });
    $('#view-cards').querySelectorAll('.theme-tile').forEach((b) => {
      b.onclick = () => {
        selectedThemeId = b.dataset.tid;
        window.KidsAudio.sfxPop();
        renderCardsView();
        $('.main-scroll').scrollTop = 0;
      };
    });
  }

  /* ==================== Tab 3：读短文 ==================== */
  function renderStoriesView() {
    const cats = [
      { id: 'routine', label: '情景口语' },
      { id: 'sentences', label: '高频句式' },
      { id: 'story', label: '分级故事' },
    ];
    const items = STORIES.filter((s) => s.category === activeStoryCat);
    $('#view-stories').innerHTML = `
      <div class="cards-filter-bar">
        ${cats.map((c) => `<button class="pill-filter ${activeStoryCat === c.id ? 'active' : ''}" data-sc="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div class="stories-grid">
        ${items.map((st) => `
          <button class="story-card" data-sid="${st.id}">
            <div class="story-cover-wrap" style="background:${st.bg};">
              ${st.cover
                ? `<img src="${st.cover}" alt="${st.titleCn}" loading="lazy">`
                : `<span class="story-cover-art">${I().themeIcon(st.id.includes('1') ? 'self' : 'traits')}</span>`
              }
              <span class="story-lvl-badge">${st.level}</span>
            </div>
            <div class="story-card-foot">
              <div class="story-card-en">${st.titleEn}</div>
              <div class="story-card-cn">${st.titleCn} · ${st.lines.length}句</div>
            </div>
          </button>`).join('')}
      </div>`;

    $('#view-stories').querySelectorAll('[data-sc]').forEach((b) => {
      b.onclick = () => { activeStoryCat = b.dataset.sc; renderStoriesView(); };
    });
    $('#view-stories').querySelectorAll('[data-sid]').forEach((b) => {
      b.onclick = () => {
        const st = STORIES.find((x) => x.id === b.dataset.sid);
        if (st) openStoryReader(st);
      };
    });
  }

  /* ==================== Tab 4：成长词库 ==================== */
  function renderBankView() {
    const counts = window.KidsStore.getCountsByStatus();
    const listIds = counts[activeBankTab] || [];
    const listWords = listIds.map((id) => wordsById[id]).filter(Boolean).slice(0, 40);
    const total = DATA.meta.totalWords;

    $('#view-bank').innerHTML = `
      <div class="profile-banner">
        <div class="profile-left">
          <div class="profile-avatar" style="padding:0;overflow:hidden;"><img src="assets/covers/mascot.jpg" alt="回声小云朵" style="width:100%;height:100%;object-fit:cover;"></div>
          <div>
            <div class="profile-name">小小英语探险家</div>
            <div class="profile-sub">回声小乐园 · 共 ${total} 词 / 33 主题</div>
          </div>
        </div>
        <div class="streak-pill">
          <strong>${window.KidsStore.state.streak}</strong>
          <small>坚持天数</small>
        </div>
      </div>

      <div class="wordbank-card">
        <div class="wordbank-tabs">
          <button class="wb-tab ${activeBankTab === 'seen' ? 'active' : ''}" data-bt="seen">见过 ${counts.seen.length}</button>
          <button class="wb-tab ${activeBankTab === 'learned' ? 'active' : ''}" data-bt="learned">学过 ${counts.learned.length}</button>
          <button class="wb-tab ${activeBankTab === 'mastered' ? 'active' : ''}" data-bt="mastered">记住 ${counts.mastered.length}</button>
        </div>
        <div class="wb-grid">
          ${listWords.length ? listWords.map((w) => `
            <div class="word-tile" data-wid="${w.id}" style="padding:10px 8px;">
              <div class="word-tile-media" style="aspect-ratio:1.2/1;">
                ${renderVisual(w, 'sm')}
              </div>
              <div class="word-tile-en" style="font-size:15.5px;">${w.word}</div>
              <div class="word-tile-cn">${w.cn}</div>
            </div>`).join('') : `<div class="wb-empty">还没有单词哦，快去「背单词」或「单词卡」认识新词吧！</div>`}
        </div>
        ${listWords.length ? `<button class="btn-big-pill btn-learn" id="wbVerifyBtn" style="width:100%;">立即验证抽查</button>` : ''}
      </div>

      <div class="settings-card">
        <div class="settings-row">
          <span>童声口音</span>
          <button class="accent-pill" id="stAccentBtn">
            ${window.KidsStore.state.accent === 'uk' ? `${I().ui('flagUK')}<span>英音童声</span>` : `${I().ui('flagUS')}<span>美音童声</span>`}
          </button>
        </div>
        <div class="settings-row">
          <span>每日新词目标</span>
          <button class="accent-pill" id="stGoalBtn" style="padding:0 14px;">每天 ${window.KidsStore.state.dailyGoal} 词</button>
        </div>
        <div class="settings-row">
          <span>游戏音效</span>
          <button class="accent-pill" id="stSfxBtn" style="padding:0 14px;">${window.KidsStore.state.sfxEnabled ? '已开启' : '已关闭'}</button>
        </div>
        <div class="settings-row">
          <span>重置学习记录</span>
          <button class="accent-pill" id="stResetBtn" style="padding:0 14px;color:#DE4462;border-color:#F8C1CD;">清空</button>
        </div>
      </div>
    `;

    $('#view-bank').querySelectorAll('[data-bt]').forEach((b) => {
      b.onclick = () => { activeBankTab = b.dataset.bt; renderBankView(); };
    });
    $('#view-bank').querySelectorAll('.word-tile').forEach((el) => {
      el.onclick = () => {
        const w = wordsById[el.dataset.wid];
        if (w) window.KidsAudio.speakWord(w);
      };
    });
    const vbtn = $('#wbVerifyBtn');
    if (vbtn) vbtn.onclick = () => openGameOverlay('pic', listWords, '词库验证抽查');
    $('#stAccentBtn').onclick = () => {
      window.KidsStore.state.accent = window.KidsStore.state.accent === 'us' ? 'uk' : 'us';
      window.KidsStore.save();
      updateAccentBtn();
      renderBankView();
    };
    $('#stGoalBtn').onclick = () => {
      const goals = [5, 10, 15, 20];
      const next = goals[(goals.indexOf(window.KidsStore.state.dailyGoal) + 1) % goals.length];
      window.KidsStore.state.dailyGoal = next;
      window.KidsStore.save();
      renderBankView();
    };
    $('#stSfxBtn').onclick = () => {
      window.KidsStore.state.sfxEnabled = !window.KidsStore.state.sfxEnabled;
      window.KidsStore.save();
      renderBankView();
    };
    $('#stResetBtn').onclick = () => {
      if (confirm('确定要清空所有学习进度和词库记录吗？')) {
        window.KidsStore.resetAll();
        showToast('已清空学习记录');
        renderBankView();
      }
    };
  }

  /* ==================== 覆盖层 ==================== */
  function openOverlay(title) {
    $('#ovTitle').textContent = title;
    $('#ovSheet').classList.add('open');
    $('#ovBody').scrollTop = 0;
  }
  function closeOverlay() {
    window.KidsAudio.stopAll();
    window.KidsAudio.stopRecording();
    $('#ovSheet').classList.remove('open');
    if (activeTab === 'learn') renderLearnHome();
    if (activeTab === 'cards') renderCardsView();
    if (activeTab === 'bank') renderBankView();
  }

  /* ---- 换书弹窗 ---- */
  function openBookPicker() {
    let group = 'kindergarten';
    function draw() {
      openOverlay('选择词书');
      const items = DATA.books.filter((b) => b.group === group);
      const curId = window.KidsStore.state.currentBookId;
      $('#ovBody').innerHTML = `
        <div class="book-picker-tabs">
          <button class="bp-tab ${group === 'kindergarten' ? 'active' : ''}" data-g="kindergarten">幼儿启蒙</button>
          <button class="bp-tab ${group === 'theme' ? 'active' : ''}" data-g="theme">热门主题</button>
          <button class="bp-tab ${group === 'primary' ? 'active' : ''}" data-g="primary">小学进阶</button>
        </div>
        <div class="bp-list">
          ${items.map((b) => `
            <div class="bp-item ${b.id === curId ? 'current' : ''}">
              <div class="bp-badge" style="background:${b.color};">${renderBookBadge(b)}</div>
              <div class="bp-body">
                <div class="bp-title">${b.title}</div>
                <div class="bp-desc">${b.desc}</div>
                <div class="bp-count">共 ${b.wordIds.length} 词</div>
              </div>
              <button class="bp-use-btn" data-bid="${b.id}">${b.id === curId ? '学习中' : '学这本'}</button>
            </div>`).join('')}
        </div>`;
      $('#ovFoot').innerHTML = `<button id="bpClose" class="btn-big-pill" style="width:100%;background:#F5ECDB;color:#5D6A85;border-bottom:4px solid #E2D4BA;">返回</button>`;
      $('#bpClose').onclick = closeOverlay;
      $('#ovBody').querySelectorAll('[data-g]').forEach((btn) => { btn.onclick = () => { group = btn.dataset.g; draw(); }; });
      $('#ovBody').querySelectorAll('[data-bid]').forEach((btn) => {
        btn.onclick = () => {
          window.KidsStore.state.currentBookId = btn.dataset.bid;
          window.KidsStore.save();
          showToast('已切换词书');
          closeOverlay();
        };
      });
    }
    draw();
  }

  /* ---- 3 步学习流（学 → 读 → 练） ---- */
  function openLearnSession(words, title) {
    if (!words.length) return;
    let idx = 0;
    let step = 1;
    let phonicsOpen = false;
    let recStatus = '';
    let recStars = 0;

    function draw() {
      if (idx >= words.length) {
        window.KidsAudio.sfxCelebrate();
        openOverlay('学习完成');
        $('#ovBody').innerHTML = `
          <div class="learn-card" style="margin-top:26px;padding:30px 18px;">
            <div style="margin-bottom:10px;">${I().ui('party', 'xl')}</div>
            <div class="learn-word" style="font-size:26px;">太棒啦，完成 ${words.length} 词！</div>
            <div class="learn-pos-cn">已自动加入艾宾浩斯复习计划</div>
            <button id="lsDoneBtn" class="btn-big-pill btn-learn" style="width:100%;margin-top:14px;">回到主页</button>
          </div>`;
        $('#ovFoot').innerHTML = '';
        $('#lsDoneBtn').onclick = closeOverlay;
        return;
      }

      const w = words[idx];
      window.KidsStore.markSeen(w.id);
      openOverlay(`${idx + 1} / ${words.length} · ${title}`);

      const stepBar = `
        <div class="step-dots">
          <div class="step-pill ${step === 1 ? 'active' : 'done'}">1. 学</div>
          <div class="step-pill ${step === 2 ? 'active' : (step > 2 ? 'done' : '')}">2. 读</div>
          <div class="step-pill ${step === 3 ? 'active' : ''}">3. 练</div>
        </div>`;

      if (step === 1) {
        $('#ovBody').innerHTML = `
          ${stepBar}
          <div class="learn-card">
            <div class="learn-word">${w.word}</div>
            <div class="learn-pos-cn">${w.pos ? w.pos + ' ' : ''}${w.cnFull || w.cn}</div>
            <div class="learn-media" id="lmPic">${renderVisual(w, 'lg')}</div>
            <button class="ipa-chip" id="lmSpeak">${I().ui('speaker', 'sm')}<span>${w.ipa || '点我听发音'}</span></button>
            ${w.chunks ? `
              <div class="phonics-box">
                <button class="phonics-toggle-head" id="phToggle">
                  <span style="display:inline-flex;align-items:center;gap:5px;">${I().ui('sparkle', 'sm')}自然拼读拆解（点击展开/收起）</span>
                  <span>${phonicsOpen ? '收起' : '展开'}</span>
                </button>
                ${phonicsOpen ? `
                  <div class="phonics-chunks">
                    ${w.chunks.map((c, ci) => `
                      <div class="p-chunk ${c.k}" data-ci="${ci}">
                        <strong>${c.t}</strong>
                        <small>${c.k === 's' ? '不发音' : (c.p || '')}</small>
                      </div>`).join('')}
                  </div>
                  <div style="font-size:11px;color:#96A1B8;text-align:center;margin-top:8px;font-weight:700;">橙色辅音 · 绿色元音 · 灰色不发音</div>
                ` : ''}
              </div>` : ''}
            <div class="example-box" id="lmEx">
              <div>
                <div class="example-en">${w.exEn}</div>
                <div class="example-cn">${w.exCn}</div>
              </div>
              ${I().ui('speaker')}
            </div>
          </div>`;
        $('#ovFoot').innerHTML = `<button class="btn-big-pill btn-learn" id="lsNext" style="width:100%;">继续 · 开口跟读</button>`;
        $('#lmPic').onclick = () => window.KidsAudio.speakWord(w);
        $('#lmSpeak').onclick = () => window.KidsAudio.speakWord(w);
        $('#lmEx').onclick = () => window.KidsAudio.speakText(w.exEn);
        const pt = $('#phToggle');
        if (pt) pt.onclick = () => { phonicsOpen = !phonicsOpen; window.KidsAudio.sfxPop(); draw(); };
        $('#ovBody').querySelectorAll('.p-chunk').forEach((chEl) => {
          chEl.onclick = () => {
            chEl.classList.add('playing');
            window.KidsAudio.speakWord(w, { rate: 0.78 });
            setTimeout(() => chEl.classList.remove('playing'), 550);
          };
        });
        $('#lsNext').onclick = () => { step = 2; recStatus = ''; recStars = 0; draw(); };
        window.KidsAudio.speakWord(w);
      } else if (step === 2) {
        $('#ovBody').innerHTML = `
          ${stepBar}
          <div class="learn-card" style="padding:22px 16px;">
            <div class="learn-word">${w.word}</div>
            <div class="learn-pos-cn">${w.cn}</div>
            <div class="learn-media" style="width:170px;height:170px;" id="lmPic2">${renderVisual(w, 'md')}</div>
            <button class="mic-big-btn" id="micBtn" aria-label="开始录音">${I().ui('mic')}</button>
            <div class="mic-tip" id="micTip">${recStatus || '点一下麦克风，跟着小老师大声读'}</div>
            ${recStars ? `<div class="star-row">${Array.from({ length: 3 }, (_, k) => I().ui(k < recStars ? 'starFill' : 'starEmpty')).join('')}</div>` : ''}
            <div class="rec-compare-row">
              <button class="mini-chip-btn blue" id="cmpOrig" style="padding:8px 14px;">${I().ui('speaker', 'sm')}<span>听原声</span></button>
              <button class="mini-chip-btn mint" id="cmpMine" style="padding:8px 14px;" ${window.KidsAudio.hasRecording ? '' : 'disabled'}>${I().ui('play', 'sm')}<span>听我的</span></button>
            </div>
          </div>`;
        $('#ovFoot').innerHTML = `<button class="btn-big-pill btn-learn" id="lsNext2" style="width:100%;">继续 · 小游戏巩固</button>`;
        $('#lmPic2').onclick = () => window.KidsAudio.speakWord(w);
        $('#cmpOrig').onclick = () => window.KidsAudio.speakWord(w);
        $('#cmpMine').onclick = () => { if (!window.KidsAudio.playLastRecording()) showToast('先录一段音再对比哦'); };
        const micBtn = $('#micBtn');
        micBtn.onclick = () => {
          if (window.KidsAudio.isRecording) {
            window.KidsAudio.stopRecording();
            micBtn.classList.remove('recording');
            $('#micTip').textContent = '录音完成，点「听我的」对比一下吧';
            return;
          }
          window.KidsAudio.startRecording(w.word, (ev) => {
            if (ev.type === 'started') {
              micBtn.classList.add('recording');
              $('#micTip').textContent = '正在听你说... 说完再点一下结束';
            } else if (ev.type === 'score') {
              recStars = ev.stars;
              recStatus = ev.stars === 3 ? `太棒啦！读得很标准（"${ev.heard}"）` : `很勇敢！听到 "${ev.heard}"，再试一次更标准`;
              draw();
            } else if (ev.type === 'saved') {
              micBtn.classList.remove('recording');
              const btn = $('#cmpMine');
              if (btn) btn.disabled = false;
            } else if (ev.type === 'nomic') {
              micBtn.classList.remove('recording');
              $('#micTip').textContent = ev.message;
            }
          });
        };
        $('#lsNext2').onclick = () => { step = 3; draw(); };
      } else {
        const others = DATA.words.filter((x) => x.id !== w.id);
        const decoy = others[Math.floor(Math.random() * others.length)];
        const opts = Math.random() > 0.5 ? [w, decoy] : [decoy, w];
        $('#ovBody').innerHTML = `
          ${stepBar}
          <div class="learn-card" style="padding:22px 16px;">
            <div style="font-size:14px;font-weight:800;color:#5D6A85;margin-bottom:8px;">哪个是 “${w.cn}”？</div>
            <button class="ipa-chip" id="s3Speak">${I().ui('speaker', 'sm')}<span>听发音选一选</span></button>
            <div class="quiz-options-grid">
              ${opts.map((o) => `
                <button class="quiz-pic-opt" data-oid="${o.id}">
                  <div style="width:78%;height:72%;display:flex;align-items:center;justify-content:center;">${renderVisual(o, 'sm')}</div>
                  <span style="font-size:15.5px;font-weight:800;margin-top:6px;">${o.word}</span>
                </button>`).join('')}
            </div>
            <div id="s3Fb" style="margin-top:12px;font-size:14.5px;font-weight:800;min-height:22px;"></div>
          </div>`;
        $('#ovFoot').innerHTML = `<button class="btn-big-pill btn-review" id="lsDoneOne" style="width:100%;">跳过直接下一个</button>`;
        $('#s3Speak').onclick = () => window.KidsAudio.speakWord(w);
        $('#lsDoneOne').onclick = () => { window.KidsStore.markLearned(w.id); idx++; step = 1; phonicsOpen = false; draw(); };
        $('#ovBody').querySelectorAll('.quiz-pic-opt').forEach((b) => {
          b.onclick = () => {
            if (b.dataset.oid === w.id) {
              b.classList.add('correct');
              window.KidsAudio.sfxCorrect();
              window.KidsStore.markLearned(w.id);
              window.KidsStore.recordQuizResult(w.id, true);
              $('#s3Fb').style.color = '#129A60';
              $('#s3Fb').textContent = '答对啦，真聪明！';
              setTimeout(() => { idx++; step = 1; phonicsOpen = false; draw(); }, 700);
            } else {
              b.classList.add('wrong');
              window.KidsAudio.sfxWrong();
              $('#s3Fb').style.color = '#DE4462';
              $('#s3Fb').textContent = '再试一次哦';
              setTimeout(() => b.classList.remove('wrong'), 400);
            }
          };
        });
      }
    }
    draw();
  }

  /* ---- 游戏覆盖层 ---- */
  function openGameOverlay(kind, pool, title) {
    openOverlay(title);
    const body = $('#ovBody');
    const foot = $('#ovFoot');
    if (kind === 'pic') window.KidsGames.startPicQuiz(body, foot, pool, DATA.words, closeOverlay);
    else if (kind === 'match') window.KidsGames.startMatchGame(body, foot, pool, closeOverlay);
    else if (kind === 'spell') window.KidsGames.startSpellGame(body, foot, pool, closeOverlay);
    else window.KidsGames.startFlashcards(body, foot, pool, closeOverlay);
  }

  /* ---- 读短文阅读器 ---- */
  function openStoryReader(story) {
    let activeLine = 0;
    let hideCn = false;
    let speed = 1.0;
    let playingAll = false;

    function draw() {
      openOverlay(`${story.titleEn} ${story.titleCn}`);
      $('#ovBody').innerHTML = `
        <div class="reader-hero" style="background:${story.bg};">
          ${story.cover ? `<img src="${story.cover}" alt="${story.titleCn}">` : `<span class="story-cover-art">${I().themeIcon(story.id.includes('1') ? 'self' : 'traits')}</span>`}
        </div>
        <div class="reader-lines ${hideCn ? 'hide-cn' : ''}">
          ${story.lines.map((l, i) => `
            <div class="reader-line ${i === activeLine ? 'active' : ''}" data-li="${i}">
              <div class="rl-en">${l.en}</div>
              <div class="rl-cn">${l.cn}</div>
            </div>`).join('')}
        </div>`;
      $('#ovFoot').innerHTML = `
        <div class="reader-toolbar">
          <button class="rt-btn" id="rtSpeed">${I().ui('turtle')}<span>${speed}x</span></button>
          <button class="rt-btn ${playingAll ? 'active' : ''}" id="rtPlayAll">${I().ui(playingAll ? 'pause' : 'play')}<span>连读</span></button>
          <button class="rt-btn" id="rtPrev">${I().ui('prev')}<span>上句</span></button>
          <button class="rt-btn ${hideCn ? 'active' : ''}" id="rtCn"><strong style="font-size:16px;line-height:20px;">译</strong><span>${hideCn ? '显示' : '隐藏'}</span></button>
          <button class="rt-btn" id="rtMic">${I().ui('mic')}<span>跟读</span></button>
        </div>`;

      const playLine = (i) => {
        activeLine = i;
        $('#ovBody').querySelectorAll('.reader-line').forEach((el, k) => el.classList.toggle('active', k === i));
        return window.KidsAudio.speakText(story.lines[i].en, { storyId: story.id, lineIdx: i, rate: speed });
      };

      $('#ovBody').querySelectorAll('.reader-line').forEach((el) => {
        el.onclick = () => { playingAll = false; playLine(Number(el.dataset.li)); };
      });
      $('#rtSpeed').onclick = () => {
        const speeds = [0.75, 1.0, 1.2];
        speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
        draw();
      };
      $('#rtCn').onclick = () => { hideCn = !hideCn; draw(); };
      $('#rtPrev').onclick = () => { playingAll = false; playLine((activeLine - 1 + story.lines.length) % story.lines.length); };
      $('#rtPlayAll').onclick = async () => {
        if (playingAll) { playingAll = false; window.KidsAudio.stopAll(); draw(); return; }
        playingAll = true; draw();
        for (let i = activeLine; i < story.lines.length && playingAll; i++) {
          await playLine(i);
        }
        playingAll = false;
        if ($('#ovSheet').classList.contains('open')) draw();
      };
      $('#rtMic').onclick = () => {
        showToast('大声跟读当前句子吧，再点结束');
        window.KidsAudio.startRecording(story.lines[activeLine].en, (ev) => {
          if (ev.type === 'score') showToast(`听到 "${ev.heard}" · ${ev.stars} 颗星`);
        });
      };
    }
    draw();
  }

  /* ---- 独家 4 大实景寻宝 ---- */
  function openSceneOverlay(sceneId) {
    const sc = SCENE_META[sceneId] || SCENE_META.cooking;
    let activeWord = null;

    function draw() {
      openOverlay(sc.title);
      const hotEntries = Object.entries(sc.hotspots);
      $('#ovBody').innerHTML = `
        <div class="cards-filter-bar" style="margin-bottom:10px;">
          ${Object.entries(SCENE_META).map(([id, m]) => `
            <button class="pill-filter ${id === sceneId ? 'active' : ''}" data-sid="${id}">${m.short}</button>
          `).join('')}
        </div>
        <div class="scene-stage-wrap">
          <img src="${sc.img}" alt="${sc.title}">
          ${hotEntries.map(([wname, [x, y]]) => `
            <button class="scene-hotspot ${activeWord === wname ? 'active' : ''}" data-w="${wname}" style="left:${x}%;top:${y}%;">${wname}</button>
          `).join('')}
        </div>
        <div class="learn-card" style="padding:14px;">
          ${activeWord ? (() => {
            const wid = 'w_' + activeWord.toLowerCase().replace(/[^a-z0-9]+/g, '_');
            const wObj = wordsById[wid];
            if (!wObj) return `<div style="font-weight:800;">${activeWord}</div>`;
            return `
              <div style="font-size:24px;font-weight:800;">${wObj.word} <span style="font-size:15px;color:#5D6A85;">${wObj.cn}</span></div>
              <div style="font-size:12.5px;color:#96A1B8;margin:4px 0 8px;font-weight:700;">${wObj.exEn} · ${wObj.exCn}</div>
              ${wObj.chunks ? `<div class="phonics-chunks" style="margin-top:4px;">${wObj.chunks.map((c) => `<div class="p-chunk ${c.k}" style="min-width:40px;padding:5px 8px;"><strong style="font-size:16px;">${c.t}</strong><small>${c.k === 's' ? '默' : (c.p || '')}</small></div>`).join('')}</div>` : ''}`;
          })() : `<div style="font-size:13.5px;font-weight:800;color:#5D6A85;">点一下画里的任意蓝色词标，听童声发音并看自然拼读</div>`}
        </div>`;
      $('#ovFoot').innerHTML = `<button id="scClose" class="btn-big-pill" style="width:100%;background:#F5ECDB;color:#5D6A85;border-bottom:4px solid #E2D4BA;">关闭实景图</button>`;
      $('#scClose').onclick = closeOverlay;
      $('#ovBody').querySelectorAll('[data-sid]').forEach((b) => { b.onclick = () => openSceneOverlay(b.dataset.sid); });
      $('#ovBody').querySelectorAll('.scene-hotspot').forEach((b) => {
        b.onclick = () => {
          activeWord = b.dataset.w;
          const wid = 'w_' + activeWord.toLowerCase().replace(/[^a-z0-9]+/g, '_');
          const wObj = wordsById[wid];
          if (wObj) { window.KidsStore.markSeen(wObj.id); window.KidsAudio.speakWord(wObj); }
          else { window.KidsAudio.speakWord(activeWord); }
          draw();
        };
      });
    }
    draw();
  }

  /* ==================== 初始化 ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    $('#brandSlot').innerHTML = I().ui('brandMark');
    updateAccentBtn();
    $('#accentToggle').onclick = () => {
      window.KidsStore.state.accent = window.KidsStore.state.accent === 'us' ? 'uk' : 'us';
      window.KidsStore.save();
      updateAccentBtn();
      showToast(window.KidsStore.state.accent === 'uk' ? '已切换为英音童声' : '已切换为美音童声');
    };
    $('#backBtn').onclick = () => {
      if (activeTab === 'cards' && selectedThemeId) {
        selectedThemeId = null;
        renderCardsView();
      }
    };
    $('#ovCloseBtn').onclick = closeOverlay;
    document.querySelectorAll('.tab-item').forEach((b) => {
      b.onclick = () => switchTab(b.dataset.tab);
    });
    switchTab('learn');
  });
})();
