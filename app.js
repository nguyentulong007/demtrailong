// ==========================================================================
// Đêm Trải Lòng — Game Logic, 3D Deck, Random 1-3 Drinks / Penalties & Audio
// ==========================================================================

(function () {
  'use strict';

  const STORAGE_KEY = 'dem_trai_long_v1';
  const DATA = window.LOVE_DECK_DATA;

  // --- Sound Synthesizer (Web Audio API, zero external dependencies) ---
  class SoundEngine {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playFlip() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.11);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    playShuffle() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      for (let i = 0; i < 4; i++) {
        const start = ctx.currentTime + i * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(190 + i * 45, start);
        osc.frequency.exponentialRampToValueAtTime(120, start + 0.05);
        gain.gain.setValueAtTime(0.05, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.055);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.06);
      }
    }

    playWineClink() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [1180, 1760].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.02);
        gain.gain.setValueAtTime(0.07, now + idx * 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.02);
        osc.stop(now + 0.48);
      });
    }

    playHeartChime() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const start = now + i * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.055, start);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.35);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.36);
      });
    }

    playTick() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    }

    playTimeUp() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [660, 495].forEach((freq, idx) => {
        const start = now + idx * 0.14;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.38);
      });
    }
  }

  const sound = new SoundEngine();

  // --- Default State ---
  function createDefaultState() {
    return {
      players: [
        { name: 'Anh', drinks: 0, answered: 0 },
        { name: 'Em', drinks: 0, answered: 0 }
      ],
      activePlayer: 0,
      selectedCategory: 'all',
      penaltyMode: 'standard', // 'standard' (1-3 ly) | 'light' (1-2 ly) | 'heavy' (2-3 ly)
      theme: 'dark', // 'dark' | 'light'
      timerDuration: 45, // 0 = off, or seconds (30 / 45 / 60 / 90)
      autoDrinkOnTimeout: false,
      soundEnabled: true,
      drawnIds: [],
      customQuestions: [],
      customDrinks: [],
      history: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const validModes = ['standard', 'light', 'heavy'];
      const penaltyMode = validModes.includes(parsed.penaltyMode) ? parsed.penaltyMode : 'standard';
      const sharedTheme = localStorage.getItem('dem_shared_theme');
      const theme = (sharedTheme || parsed.theme) === 'light' ? 'light' : 'dark';
      const validTimers = [0, 30, 45, 60, 90];
      const timerDuration = validTimers.includes(parsed.timerDuration) ? parsed.timerDuration : 45;
      return {
        ...createDefaultState(),
        ...parsed,
        penaltyMode,
        theme,
        timerDuration,
        autoDrinkOnTimeout: Boolean(parsed.autoDrinkOnTimeout),
        customDrinks: Array.isArray(parsed.customDrinks) ? parsed.customDrinks : [],
        players:
          Array.isArray(parsed.players) && parsed.players.length === 2
            ? parsed.players
            : createDefaultState().players
      };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota issues
    }
  }

  let state = loadState();
  sound.enabled = state.soundEnabled !== false;

  // Ephemeral UI state
  let currentCard = null;
  let currentFate = null;
  let isCardFlipped = false;
  let isRollingFate = false;
  let customModalTab = 'question';
  let toastTimer = null;

  // Thinking Timer runtime state
  const RING_CIRCUMFERENCE = 2 * Math.PI * 15.5;
  let timerRemaining = 0;
  let timerInterval = null;
  let timerPaused = false;
  let timerPausedByModal = false;
  let autoDrinkTimeoutId = null;

  // --- DOM Elements ---
  const el = {
    btnTimerToggle: document.getElementById('btnTimerToggle'),
    timerNavLabel: document.getElementById('timerNavLabel'),
    btnTheme: document.getElementById('btnTheme'),
    btnSound: document.getElementById('btnSound'),
    btnAddCard: document.getElementById('btnAddCard'),
    btnHistory: document.getElementById('btnHistory'),
    historyBadge: document.getElementById('historyBadge'),
    btnSettings: document.getElementById('btnSettings'),

    player0Card: document.getElementById('player0Card'),
    player1Card: document.getElementById('player1Card'),
    player0Name: document.getElementById('player0Name'),
    player1Name: document.getElementById('player1Name'),
    player0Drinks: document.getElementById('player0Drinks'),
    player1Drinks: document.getElementById('player1Drinks'),
    player0Answered: document.getElementById('player0Answered'),
    player1Answered: document.getElementById('player1Answered'),
    btnSwapTurn: document.getElementById('btnSwapTurn'),

    categoryList: document.getElementById('categoryList'),
    deckCounter: document.getElementById('deckCounter'),
    modeIndicator: document.getElementById('modeIndicator'),

    cardArena: document.querySelector('.card-arena'),
    playingCard: document.getElementById('playingCard'),
    cardCategory: document.getElementById('cardCategory'),
    cardDepth: document.getElementById('cardDepth'),
    cardQuestion: document.getElementById('cardQuestion'),
    cardPromptHint: document.getElementById('cardPromptHint'),

    timerStrip: document.getElementById('timerStrip'),
    timerRingProgress: document.getElementById('timerRingProgress'),
    timerSeconds: document.getElementById('timerSeconds'),
    timerStatus: document.getElementById('timerStatus'),
    btnTimerPause: document.getElementById('btnTimerPause'),
    btnTimerReset: document.getElementById('btnTimerReset'),

    fateBox: document.getElementById('fateBox'),
    fateLabel: document.getElementById('fateLabel'),
    btnRerollFate: document.getElementById('btnRerollFate'),
    fateBadge: document.getElementById('fateBadge'),
    fateTitle: document.getElementById('fateTitle'),
    fateDesc: document.getElementById('fateDesc'),

    drawControls: document.getElementById('drawControls'),
    resolveControls: document.getElementById('resolveControls'),
    btnDraw: document.getElementById('btnDraw'),
    btnShuffle: document.getElementById('btnShuffle'),
    btnAnswered: document.getElementById('btnAnswered'),
    btnTakeFate: document.getElementById('btnTakeFate'),
    btnTakeFateIcon: document.getElementById('btnTakeFateIcon'),
    btnTakeFateText: document.getElementById('btnTakeFateText'),
    btnNextCard: document.getElementById('btnNextCard'),

    toast: document.getElementById('toast'),

    // Settings Modal
    settingsModal: document.getElementById('settingsModal'),
    inputP0: document.getElementById('inputP0'),
    inputP1: document.getElementById('inputP1'),
    selectTheme: document.getElementById('selectTheme'),
    selectTimerDuration: document.getElementById('selectTimerDuration'),
    checkAutoDrink: document.getElementById('checkAutoDrink'),
    btnSaveSettings: document.getElementById('btnSaveSettings'),
    btnResetGame: document.getElementById('btnResetGame'),

    // Add Custom Modal
    addCardModal: document.getElementById('addCardModal'),
    tabAddQuestion: document.getElementById('tabAddQuestion'),
    tabAddPenalty: document.getElementById('tabAddPenalty'),
    panelAddQuestion: document.getElementById('panelAddQuestion'),
    panelAddPenalty: document.getElementById('panelAddPenalty'),
    customCategory: document.getElementById('customCategory'),
    customQuestionText: document.getElementById('customQuestionText'),
    customHintText: document.getElementById('customHintText'),
    customPenaltyCups: document.getElementById('customPenaltyCups'),
    customPenaltyTitle: document.getElementById('customPenaltyTitle'),
    customPenaltyDesc: document.getElementById('customPenaltyDesc'),
    btnSubmitCustom: document.getElementById('btnSubmitCustom'),

    // History Drawer
    historyDrawer: document.getElementById('historyDrawer'),
    historySummary: document.getElementById('historySummary'),
    historyList: document.getElementById('historyList')
  };

  // --- Helpers ---
  function getAllQuestions() {
    return [...DATA.questions, ...state.customQuestions];
  }

  function getAllDrinkFates() {
    return [...DATA.drinkFates, ...state.customDrinks];
  }

  function getCategoryInfo(catId) {
    return DATA.categories.find((c) => c.id === catId) || DATA.categories[0];
  }

  function getFilteredPool(catId = state.selectedCategory) {
    const all = getAllQuestions();
    if (catId === 'all') return all;
    return all.filter((q) => q.category === catId);
  }

  function getRemainingCards(catId = state.selectedCategory) {
    const drawnSet = new Set(state.drawnIds);
    return getFilteredPool(catId).filter((q) => !drawnSet.has(q.id));
  }

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2600);
  }

  // --- Fate Randomizer (100% phạt bằng ly rượu — không có hình phạt hành động) ---
  function pickRandomFate() {
    const mode = state.penaltyMode;
    let targetCups = 1;

    if (mode === 'light') {
      // Random 1-2 ly
      targetCups = Math.random() < 0.55 ? 1 : 2;
    } else if (mode === 'heavy') {
      // Random 2-3 ly
      targetCups = Math.random() < 0.55 ? 2 : 3;
    } else {
      // 'standard': Random 1-3 ly (1 ly 40%, 2 ly 38%, 3 ly 22%)
      const r = Math.random();
      targetCups = r < 0.4 ? 1 : r < 0.78 ? 2 : 3;
    }

    const pool = getAllDrinkFates().filter((f) => f.cups === targetCups);
    const chosen = pool.length > 0 ? randomItem(pool) : DATA.drinkFates[0];

    return {
      type: 'drink',
      cups: chosen.cups,
      badge: chosen.badge || '🍷'.repeat(chosen.cups),
      title: chosen.title,
      desc: chosen.desc
    };
  }

  function renderFate(fate) {
    currentFate = fate;
    el.fateBox.classList.remove('type-dare');
    const rangeLabel =
      state.penaltyMode === 'light'
        ? '1–2 ly'
        : state.penaltyMode === 'heavy'
          ? '2–3 ly'
          : '1–3 ly';
    el.fateLabel.textContent = `Nếu không dám trả lời — Phạt rượu ngẫu nhiên (${rangeLabel})`;
    el.fateBadge.textContent = fate.badge;
    el.fateTitle.textContent = fate.title;
    el.fateDesc.textContent = fate.desc;

    el.btnTakeFateIcon.textContent = '🍷';
    el.btnTakeFateText.textContent = `Uống ${fate.cups} ly`;
    if (state.timerDuration > 0 && timerRemaining === 0 && isCardFlipped) {
      el.timerStatus.textContent = `Hết giờ! Chốt uống ${fate.cups} ly nhé 🍷`;
    }
  }

  // --- Thinking Countdown Timer ---
  function clearTimerHandles() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (autoDrinkTimeoutId) {
      clearTimeout(autoDrinkTimeoutId);
      autoDrinkTimeoutId = null;
    }
  }

  function stopThinkingTimer() {
    clearTimerHandles();
    timerPaused = false;
    timerPausedByModal = false;
    el.btnTakeFate.classList.remove('urgent-pulse');
  }

  function renderTimerNav() {
    const dur = state.timerDuration;
    el.timerNavLabel.textContent = dur > 0 ? `${dur}s` : 'Tắt';
    el.btnTimerToggle.classList.toggle('is-off', dur === 0);
  }

  function renderTimerUI() {
    const dur = state.timerDuration;
    if (dur <= 0) {
      el.timerStrip.classList.add('hidden');
      el.btnTakeFate.classList.remove('urgent-pulse');
      return;
    }

    el.timerStrip.classList.remove('hidden');
    const clamped = Math.max(0, timerRemaining);
    const ratio = dur > 0 ? clamped / dur : 0;
    const offset = RING_CIRCUMFERENCE * (1 - ratio);

    el.timerRingProgress.style.strokeDasharray = `${RING_CIRCUMFERENCE.toFixed(2)}`;
    el.timerRingProgress.style.strokeDashoffset = `${offset.toFixed(2)}`;
    el.timerSeconds.textContent = clamped > 0 ? `${clamped}` : '0';

    const isExpired = clamped === 0;
    const isWarning = !isExpired && clamped <= 10 && !timerPaused;

    el.timerStrip.classList.toggle('is-paused', timerPaused && !isExpired);
    el.timerStrip.classList.toggle('is-warning', isWarning);
    el.timerStrip.classList.toggle('is-expired', isExpired);
    el.btnTakeFate.classList.toggle('urgent-pulse', isExpired);

    el.btnTimerPause.textContent = timerPaused ? '▶' : '⏸';
    el.btnTimerPause.disabled = isExpired;

    if (isExpired) {
      const cups = currentFate ? currentFate.cups : 1;
      el.timerStatus.textContent = state.autoDrinkOnTimeout
        ? `Hết giờ! Tự động chốt uống ${cups} ly...`
        : `Hết giờ! Chốt uống ${cups} ly nhé 🍷`;
    } else if (timerPaused) {
      el.timerStatus.textContent = 'Đang tạm dừng đếm giờ';
    } else if (isWarning) {
      el.timerStatus.textContent = 'Sắp hết giờ suy nghĩ...';
    } else {
      el.timerStatus.textContent = 'Đang suy nghĩ câu trả lời...';
    }
  }

  function startThinkingTimer() {
    stopThinkingTimer();
    if (state.timerDuration <= 0 || !isCardFlipped) {
      renderTimerUI();
      return;
    }

    timerRemaining = state.timerDuration;
    timerPaused = false;
    renderTimerUI();

    timerInterval = setInterval(() => {
      if (timerPaused) return;
      timerRemaining -= 1;

      if (timerRemaining > 0 && timerRemaining <= 5) {
        sound.playTick();
      }

      if (timerRemaining <= 0) {
        timerRemaining = 0;
        clearInterval(timerInterval);
        timerInterval = null;
        sound.playTimeUp();
        renderTimerUI();

        const cups = currentFate ? currentFate.cups : 1;
        showToast(`Hết giờ suy nghĩ! Uống ${cups} ly rượu nhé 🍷`);

        if (state.autoDrinkOnTimeout && currentCard && currentFate) {
          autoDrinkTimeoutId = setTimeout(() => {
            autoDrinkTimeoutId = null;
            if (isCardFlipped && currentCard && currentFate) {
              resolveCurrentCard('penalty');
            }
          }, 1600);
        }
        return;
      }

      renderTimerUI();
    }, 1000);
  }

  function toggleTimerPause() {
    if (!isCardFlipped || state.timerDuration <= 0 || timerRemaining <= 0) return;
    timerPaused = !timerPaused;
    renderTimerUI();
    sound.playTick();
  }

  function cycleTimerPreset() {
    const order = [45, 60, 90, 0, 30];
    const idx = order.indexOf(state.timerDuration);
    const nextDur = order[(idx + 1) % order.length];
    state.timerDuration = nextDur;
    saveState();
    renderTimerNav();
    if (isCardFlipped) {
      startThinkingTimer();
    } else {
      renderTimerUI();
    }
    showToast(
      nextDur > 0
        ? `Đếm giờ suy nghĩ: ${nextDur} giây`
        : 'Đã tắt đồng hồ đếm giờ suy nghĩ'
    );
  }

  function animateFateRoll(finalFate) {
    if (isRollingFate) return;
    isRollingFate = true;
    el.fateBox.classList.add('rolling');

    let ticks = 0;
    const maxTicks = 7;
    const interval = setInterval(() => {
      ticks += 1;
      sound.playTick();
      const preview = pickRandomFate();
      el.fateBadge.textContent = preview.badge;
      el.fateTitle.textContent = preview.title;
      el.fateDesc.textContent = preview.desc;

      if (ticks >= maxTicks) {
        clearInterval(interval);
        el.fateBox.classList.remove('rolling');
        renderFate(finalFate || pickRandomFate());
        isRollingFate = false;
      }
    }, 65);
  }

  // --- Rendering UI ---
  function renderPlayers() {
    el.player0Name.textContent = state.players[0].name;
    el.player1Name.textContent = state.players[1].name;
    el.player0Drinks.textContent = state.players[0].drinks;
    el.player1Drinks.textContent = state.players[1].drinks;
    el.player0Answered.textContent = state.players[0].answered;
    el.player1Answered.textContent = state.players[1].answered;

    el.player0Card.classList.toggle('active', state.activePlayer === 0);
    el.player1Card.classList.toggle('active', state.activePlayer === 1);
  }

  function renderCategories() {
    el.categoryList.innerHTML = '';
    DATA.categories.forEach((cat) => {
      const remaining = getRemainingCards(cat.id).length;
      const total = getFilteredPool(cat.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cat-chip${state.selectedCategory === cat.id ? ' active' : ''}`;
      btn.innerHTML = `<span>${cat.icon}</span><span>${cat.label}</span><span class="cat-count">${remaining}/${total}</span>`;
      btn.addEventListener('click', () => {
        if (state.selectedCategory === cat.id) return;
        state.selectedCategory = cat.id;
        saveState();
        renderCategories();
        renderDeckMeta();
        showToast(`Đã chọn chủ đề: ${cat.label}`);
      });
      el.categoryList.appendChild(btn);
    });
  }

  function renderDeckMeta() {
    const remaining = getRemainingCards().length;
    const total = getFilteredPool().length;
    el.deckCounter.textContent = `Còn ${remaining}/${total} lá trong chủ đề này`;

    const modeMap = {
      standard: 'Phạt rượu ngẫu nhiên: 1–3 ly',
      light: 'Phạt rượu nhẹ nhàng: 1–2 ly',
      heavy: 'Phạt rượu mạnh tay: 2–3 ly'
    };
    el.modeIndicator.innerHTML = `<span class="dot-wine"></span> ${modeMap[state.penaltyMode] || modeMap.standard}`;
  }

  function renderSoundButton() {
    el.btnSound.classList.toggle('muted', !sound.enabled);
    el.btnSound.title = sound.enabled ? 'Tắt âm thanh' : 'Bật âm thanh';
  }

  function applyTheme(theme) {
    const isLight = theme === 'light';
    if (isLight) {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('dem_shared_theme', isLight ? 'light' : 'dark');
    } catch {}
    el.btnTheme.textContent = isLight ? '☾' : '☀';
    el.btnTheme.title = isLight ? 'Chuyển sang giao diện Tối' : 'Chuyển sang giao diện Sáng';
  }

  function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    applyTheme(state.theme);
    sound.playTick();
    showToast(
      state.theme === 'light'
        ? 'Đã chuyển sang giao diện Sáng ấm áp ☀️'
        : 'Đã chuyển sang giao diện Tối ánh nến 🌙'
    );
  }

  function renderHistory() {
    el.historyBadge.textContent = state.history.length;
    const totalDrinks = state.players[0].drinks + state.players[1].drinks;
    const totalAnswered = state.players[0].answered + state.players[1].answered;
    el.historySummary.textContent =
      state.history.length === 0
        ? 'Chưa có lá bài nào được ghi lại'
        : `${totalAnswered} câu trải lòng · ${totalDrinks} ly rượu đã uống`;

    if (state.history.length === 0) {
      el.historyList.innerHTML = `
        <div class="empty-history">
          <p>Những câu chuyện hai bạn chia sẻ (hoặc những ly rượu đã uống) sẽ lưu lại tại đây.</p>
        </div>
      `;
      return;
    }

    el.historyList.innerHTML = state.history
      .map((item) => {
        const outcomeClass = item.outcome === 'answered' ? 'answered' : 'penalty';
        const outcomeLabel =
          item.outcome === 'answered' ? '♡ Đã trải lòng' : item.outcomeLabel || '🍷 Nhận phạt';
        return `
          <article class="history-item">
            <div class="history-top">
              <span class="history-player">${escapeHtml(item.playerName)} · ${escapeHtml(item.categoryLabel)}</span>
              <span class="history-outcome ${outcomeClass}">${escapeHtml(outcomeLabel)}</span>
            </div>
            <p class="history-q">“${escapeHtml(item.question)}”</p>
            <p class="history-fate">${escapeHtml(item.fateSummary)}</p>
          </article>
        `;
      })
      .join('');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function populateCardFace(card) {
    const cat = getCategoryInfo(card.category);
    el.cardCategory.textContent = `${cat.icon} ${cat.label}`;
    el.cardDepth.textContent = card.depth || 'Sâu sắc';
    el.cardDepth.classList.toggle('deep-high', card.depth === 'Rất khó nói');
    el.cardQuestion.textContent = card.text;
    el.cardPromptHint.textContent = card.hint ? `Gợi ý: ${card.hint}` : '';
  }

  // --- Core Actions ---
  function drawNextCard() {
    let remaining = getRemainingCards();
    if (remaining.length === 0) {
      // Auto-reset drawn cards for this category so play never gets stuck
      const catIds = new Set(getFilteredPool().map((q) => q.id));
      state.drawnIds = state.drawnIds.filter((id) => !catIds.has(id));
      remaining = getRemainingCards();
      showToast('Đã hết bài trong chủ đề — tự động xào lại bộ bài mới!');
    }

    const picked = randomItem(remaining);
    currentCard = picked;
    state.drawnIds.push(picked.id);
    saveState();

    const rolledFate = pickRandomFate();

    if (!isCardFlipped) {
      populateCardFace(picked);
      renderFate(rolledFate);
      isCardFlipped = true;
      el.playingCard.classList.add('is-flipped');
      el.drawControls.classList.add('hidden');
      el.resolveControls.classList.remove('hidden');
      sound.playFlip();
      startThinkingTimer();
    } else {
      // Smooth card swap transition while already flipped
      stopThinkingTimer();
      el.playingCard.classList.add('card-swap-out');
      sound.playFlip();
      setTimeout(() => {
        populateCardFace(picked);
        renderFate(rolledFate);
        el.playingCard.classList.remove('card-swap-out');
        startThinkingTimer();
      }, 210);
    }

    renderCategories();
    renderDeckMeta();
  }

  function shuffleDeck() {
    stopThinkingTimer();
    sound.playShuffle();
    el.cardArena.classList.remove('shuffling');
    void el.cardArena.offsetWidth;
    el.cardArena.classList.add('shuffling');

    // Flip back to deck cover if currently open
    if (isCardFlipped) {
      isCardFlipped = false;
      currentCard = null;
      currentFate = null;
      el.playingCard.classList.remove('is-flipped');
      el.resolveControls.classList.add('hidden');
      el.drawControls.classList.remove('hidden');
    }

    setTimeout(() => {
      el.cardArena.classList.remove('shuffling');
    }, 580);

    showToast('Đã xào đều bộ bài — chạm vào bài để bốc nhé!');
  }

  function switchTurn(targetIdx) {
    state.activePlayer = typeof targetIdx === 'number' ? targetIdx : state.activePlayer === 0 ? 1 : 0;
    saveState();
    renderPlayers();
  }

  function resolveCurrentCard(outcome) {
    if (!currentCard || !currentFate) return;
    stopThinkingTimer();
    const player = state.players[state.activePlayer];
    const cat = getCategoryInfo(currentCard.category);

    let outcomeLabel = '♡ Đã trải lòng';
    let toastMsg = `${player.name} đã trải lòng thật lòng!`;

    if (outcome === 'answered') {
      player.answered += 1;
      sound.playHeartChime();
    } else {
      player.drinks += currentFate.cups;
      outcomeLabel = `🍷 Uống ${currentFate.cups} ly`;
      toastMsg = `Cạn ly! ${player.name} uống ${currentFate.cups} ly rượu 🍷`;
      sound.playWineClink();
    }

    state.history.unshift({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      playerName: player.name,
      categoryLabel: cat.label,
      question: currentCard.text,
      outcome,
      outcomeLabel,
      fateSummary:
        outcome === 'answered'
          ? `Đã chọn trả lời thật lòng (bỏ qua: ${currentFate.title})`
          : `Thực hiện: ${currentFate.title}`
    });

    // Advance turn to the other partner & draw next card
    state.activePlayer = state.activePlayer === 0 ? 1 : 0;
    saveState();
    renderPlayers();
    renderHistory();
    showToast(toastMsg);

    // Automatically draw the next card for the partner
    drawNextCard();
  }

  // --- Modals & Drawer ---
  function openModal(modalEl) {
    modalEl.classList.remove('hidden');
    if (isCardFlipped && state.timerDuration > 0 && !timerPaused && timerRemaining > 0) {
      timerPaused = true;
      timerPausedByModal = true;
      renderTimerUI();
    }
  }

  function closeModal(modalEl) {
    modalEl.classList.add('hidden');
    const anyStillOpen =
      !el.settingsModal.classList.contains('hidden') ||
      !el.addCardModal.classList.contains('hidden') ||
      !el.historyDrawer.classList.contains('hidden');
    if (!anyStillOpen && timerPausedByModal) {
      timerPaused = false;
      timerPausedByModal = false;
      renderTimerUI();
    }
  }

  function openSettings() {
    el.inputP0.value = state.players[0].name;
    el.inputP1.value = state.players[1].name;
    const radio = document.querySelector(`input[name="penaltyMode"][value="${state.penaltyMode}"]`);
    if (radio) radio.checked = true;
    el.selectTheme.value = state.theme;
    el.selectTimerDuration.value = String(state.timerDuration);
    el.checkAutoDrink.checked = Boolean(state.autoDrinkOnTimeout);
    openModal(el.settingsModal);
  }

  function saveSettings() {
    const n0 = el.inputP0.value.trim() || 'Anh';
    const n1 = el.inputP1.value.trim() || 'Em';
    const selectedMode = document.querySelector('input[name="penaltyMode"]:checked');
    const newDuration = parseInt(el.selectTimerDuration.value, 10) || 0;
    const prevDuration = state.timerDuration;

    state.players[0].name = n0;
    state.players[1].name = n1;
    state.penaltyMode = selectedMode ? selectedMode.value : state.penaltyMode;
    state.theme = el.selectTheme.value === 'light' ? 'light' : 'dark';
    state.timerDuration = newDuration;
    state.autoDrinkOnTimeout = Boolean(el.checkAutoDrink.checked);

    saveState();
    applyTheme(state.theme);
    renderPlayers();
    renderDeckMeta();
    renderTimerNav();
    if (isCardFlipped && currentCard) {
      renderFate(pickRandomFate());
    }
    closeModal(el.settingsModal);
    if (isCardFlipped && prevDuration !== newDuration) {
      startThinkingTimer();
    }
    showToast('Đã lưu thiết lập cho hai bạn!');
  }

  function resetGame() {
    stopThinkingTimer();
    state.players[0].drinks = 0;
    state.players[0].answered = 0;
    state.players[1].drinks = 0;
    state.players[1].answered = 0;
    state.activePlayer = 0;
    state.drawnIds = [];
    state.history = [];
    saveState();

    isCardFlipped = false;
    currentCard = null;
    currentFate = null;
    el.playingCard.classList.remove('is-flipped');
    el.resolveControls.classList.add('hidden');
    el.drawControls.classList.remove('hidden');

    renderPlayers();
    renderCategories();
    renderDeckMeta();
    renderHistory();
    closeModal(el.settingsModal);
    sound.playShuffle();
    showToast('Đã làm mới toàn bộ ván chơi!');
  }

  function switchCustomTab(tab) {
    customModalTab = tab;
    const isQ = tab === 'question';
    el.tabAddQuestion.classList.toggle('active', isQ);
    el.tabAddPenalty.classList.toggle('active', !isQ);
    el.panelAddQuestion.classList.toggle('hidden', !isQ);
    el.panelAddPenalty.classList.toggle('hidden', isQ);
    el.btnSubmitCustom.textContent = isQ ? 'Thêm câu hỏi vào bộ bài' : 'Thêm thẻ phạt ly';
  }

  function submitCustomEntry() {
    if (customModalTab === 'question') {
      const text = el.customQuestionText.value.trim();
      if (!text) {
        showToast('Hãy nhập nội dung câu hỏi trước nhé!');
        el.customQuestionText.focus();
        return;
      }
      const newCard = {
        id: `custom_${Date.now()}`,
        category: el.customCategory.value,
        depth: 'Của riêng hai bạn',
        text,
        hint: el.customHintText.value.trim()
      };
      state.customQuestions.push(newCard);
      saveState();
      el.customQuestionText.value = '';
      el.customHintText.value = '';
      renderCategories();
      renderDeckMeta();
      closeModal(el.addCardModal);
      showToast('Đã giấu câu hỏi của bạn vào bộ bài!');
    } else {
      const cups = Math.min(3, Math.max(1, parseInt(el.customPenaltyCups.value, 10) || 1));
      const title = el.customPenaltyTitle.value.trim() || `Uống ${cups} ly rượu`;
      const desc = el.customPenaltyDesc.value.trim();
      state.customDrinks.push({
        cups,
        badge: '🍷'.repeat(cups),
        title,
        desc: desc || `Thẻ phạt ${cups} ly rượu do hai bạn tự thêm vào đêm nay.`
      });
      saveState();
      el.customPenaltyTitle.value = '';
      el.customPenaltyDesc.value = '';
      closeModal(el.addCardModal);
      showToast(`Đã thêm thẻ phạt ${cups} ly rượu vào vòng quay!`);
    }
  }

  // --- Event Listeners ---
  el.btnTimerToggle.addEventListener('click', cycleTimerPreset);
  el.btnTimerPause.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleTimerPause();
  });
  el.btnTimerReset.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isCardFlipped && state.timerDuration > 0) {
      sound.playTick();
      startThinkingTimer();
    }
  });

  el.btnTheme.addEventListener('click', toggleTheme);

  el.btnSound.addEventListener('click', () => {
    sound.enabled = !sound.enabled;
    state.soundEnabled = sound.enabled;
    saveState();
    renderSoundButton();
    if (sound.enabled) sound.playTick();
  });

  el.playingCard.addEventListener('click', () => {
    if (!isCardFlipped) {
      drawNextCard();
    }
  });

  el.playingCard.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !isCardFlipped) {
      e.preventDefault();
      drawNextCard();
    }
  });

  el.btnDraw.addEventListener('click', drawNextCard);
  el.btnShuffle.addEventListener('click', shuffleDeck);
  el.btnNextCard.addEventListener('click', drawNextCard);
  el.btnAnswered.addEventListener('click', () => resolveCurrentCard('answered'));
  el.btnTakeFate.addEventListener('click', () => resolveCurrentCard('penalty'));

  el.btnRerollFate.addEventListener('click', (e) => {
    e.stopPropagation();
    animateFateRoll();
  });

  el.player0Card.addEventListener('click', () => switchTurn(0));
  el.player1Card.addEventListener('click', () => switchTurn(1));
  el.btnSwapTurn.addEventListener('click', () => switchTurn());

  el.btnSettings.addEventListener('click', openSettings);
  el.btnSaveSettings.addEventListener('click', saveSettings);
  el.btnResetGame.addEventListener('click', resetGame);

  el.btnAddCard.addEventListener('click', () => {
    switchCustomTab('question');
    openModal(el.addCardModal);
  });
  el.tabAddQuestion.addEventListener('click', () => switchCustomTab('question'));
  el.tabAddPenalty.addEventListener('click', () => switchCustomTab('penalty'));
  el.btnSubmitCustom.addEventListener('click', submitCustomEntry);

  el.btnHistory.addEventListener('click', () => {
    renderHistory();
    openModal(el.historyDrawer);
  });

  // Close buttons & backdrop click
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-close'));
      if (target) closeModal(target);
    });
  });

  [el.settingsModal, el.addCardModal, el.historyDrawer].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const anyModalOpen =
      !el.settingsModal.classList.contains('hidden') ||
      !el.addCardModal.classList.contains('hidden') ||
      !el.historyDrawer.classList.contains('hidden');

    if (e.key === 'Escape' && anyModalOpen) {
      closeModal(el.settingsModal);
      closeModal(el.addCardModal);
      closeModal(el.historyDrawer);
      return;
    }

    if (anyModalOpen) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

    if (e.code === 'Space') {
      e.preventDefault();
      drawNextCard();
    } else if (e.key.toLowerCase() === 'r' && isCardFlipped) {
      e.preventDefault();
      animateFateRoll();
    } else if (e.key.toLowerCase() === 'p' && isCardFlipped) {
      e.preventDefault();
      toggleTimerPause();
    }
  });

  // --- Initial Render ---
  applyTheme(state.theme);
  renderPlayers();
  renderCategories();
  renderDeckMeta();
  renderSoundButton();
  renderTimerNav();
  renderTimerUI();
  renderHistory();
})();
