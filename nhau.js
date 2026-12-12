// ==========================================================================
// Đêm Cạn Ly — Logic Bốc Bài Hội Nhậu (2–10 người, 250 câu vui, phạt 1–3 ly)
// ==========================================================================

(function () {
  'use strict';

  const STORAGE_KEY = 'dem_can_ly_v1';
  const DATA = window.PARTY_DECK_DATA;

  // --- Sound Synthesizer ---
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
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.11);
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
        osc.frequency.setValueAtTime(210 + i * 50, start);
        osc.frequency.exponentialRampToValueAtTime(130, start + 0.05);
        gain.gain.setValueAtTime(0.05, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.055);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.06);
      }
    }

    playBeerClink() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [1120, 1680].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.025);
        gain.gain.setValueAtTime(0.075, now + idx * 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.025);
        osc.stop(now + 0.45);
      });
    }

    playCheerChime() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const start = now + i * 0.06;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.055, start);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.32);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.34);
      });
    }

    playTick() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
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
      [680, 500].forEach((freq, idx) => {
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
        { name: 'Bạn 1', drinks: 0, answered: 0 },
        { name: 'Bạn 2', drinks: 0, answered: 0 },
        { name: 'Bạn 3', drinks: 0, answered: 0 },
        { name: 'Bạn 4', drinks: 0, answered: 0 }
      ],
      activePlayer: 0,
      turnMode: 'sequential', // 'sequential' | 'random'
      selectedCategory: 'all',
      penaltyMode: 'standard', // 'standard' (1-3) | 'light' (1-2) | 'heavy' (2-3)
      theme: 'dark',
      timerDuration: 30, // 0 | 20 | 30 | 45 | 60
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
      const sharedTheme = localStorage.getItem('dem_shared_theme');
      if (!raw) {
        const def = createDefaultState();
        if (sharedTheme === 'light' || sharedTheme === 'dark') def.theme = sharedTheme;
        return def;
      }
      const parsed = JSON.parse(raw);
      const validModes = ['standard', 'light', 'heavy'];
      const penaltyMode = validModes.includes(parsed.penaltyMode) ? parsed.penaltyMode : 'standard';
      const theme = (sharedTheme || parsed.theme) === 'light' ? 'light' : 'dark';
      const validTimers = [0, 20, 30, 45, 60];
      const timerDuration = validTimers.includes(parsed.timerDuration) ? parsed.timerDuration : 30;
      const players =
        Array.isArray(parsed.players) && parsed.players.length >= 2
          ? parsed.players.slice(0, 10)
          : createDefaultState().players;
      const activePlayer =
        typeof parsed.activePlayer === 'number' && parsed.activePlayer >= 0 && parsed.activePlayer < players.length
          ? parsed.activePlayer
          : 0;

      return {
        ...createDefaultState(),
        ...parsed,
        players,
        activePlayer,
        turnMode: parsed.turnMode === 'random' ? 'random' : 'sequential',
        penaltyMode,
        theme,
        timerDuration,
        autoDrinkOnTimeout: Boolean(parsed.autoDrinkOnTimeout),
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
        customDrinks: Array.isArray(parsed.customDrinks) ? parsed.customDrinks : [],
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage issues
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

    activePlayerLabel: document.getElementById('activePlayerLabel'),
    btnRandomPlayer: document.getElementById('btnRandomPlayer'),
    btnNextPlayer: document.getElementById('btnNextPlayer'),
    btnManageGroup: document.getElementById('btnManageGroup'),
    groupRoster: document.getElementById('groupRoster'),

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
    playerEditorList: document.getElementById('playerEditorList'),
    btnAddPlayerRow: document.getElementById('btnAddPlayerRow'),
    selectTurnMode: document.getElementById('selectTurnMode'),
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
    leaderboardStrip: document.getElementById('leaderboardStrip'),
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2600);
  }

  // --- Fate Randomizer (100% phạt bằng ly bia/rượu: 1–3 ly) ---
  function pickRandomFate() {
    const mode = state.penaltyMode;
    let targetCups = 1;

    if (mode === 'light') {
      targetCups = Math.random() < 0.55 ? 1 : 2;
    } else if (mode === 'heavy') {
      targetCups = Math.random() < 0.55 ? 2 : 3;
    } else {
      const r = Math.random();
      targetCups = r < 0.4 ? 1 : r < 0.78 ? 2 : 3;
    }

    const pool = getAllDrinkFates().filter((f) => f.cups === targetCups);
    const chosen = pool.length > 0 ? randomItem(pool) : DATA.drinkFates[0];

    return {
      type: 'drink',
      cups: chosen.cups,
      badge: chosen.badge || '🍻'.repeat(chosen.cups),
      title: chosen.title,
      desc: chosen.desc
    };
  }

  function renderFate(fate) {
    currentFate = fate;
    const rangeLabel =
      state.penaltyMode === 'light'
        ? '1–2 ly'
        : state.penaltyMode === 'heavy'
          ? '2–3 ly'
          : '1–3 ly';
    el.fateLabel.textContent = `Nếu né câu hỏi — Phạt rượu ngẫu nhiên (${rangeLabel})`;
    el.fateBadge.textContent = fate.badge;
    el.fateTitle.textContent = fate.title;
    el.fateDesc.textContent = fate.desc;

    el.btnTakeFateIcon.textContent = '🍻';
    el.btnTakeFateText.textContent = `Uống ${fate.cups} ly`;
    if (state.timerDuration > 0 && timerRemaining === 0 && isCardFlipped) {
      el.timerStatus.textContent = `Hết giờ! Chốt uống ${fate.cups} ly nhé 🍻`;
    }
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
        : `Hết giờ! Chốt uống ${cups} ly nhé 🍻`;
    } else if (timerPaused) {
      el.timerStatus.textContent = 'Đang tạm dừng đếm giờ';
    } else if (isWarning) {
      el.timerStatus.textContent = 'Sắp hết giờ — khai lẹ đi!';
    } else {
      el.timerStatus.textContent = 'Thời gian suy nghĩ...';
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
        const activeName = state.players[state.activePlayer]?.name || 'Người chơi';
        showToast(`Hết giờ! ${activeName} uống ${cups} ly nhé 🍻`);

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
    const order = [30, 45, 60, 0, 20];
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
      nextDur > 0 ? `Đếm giờ suy nghĩ: ${nextDur} giây` : 'Đã tắt đồng hồ đếm giờ suy nghĩ'
    );
  }

  // --- Rendering UI ---
  function renderGroupRoster() {
    const active = state.players[state.activePlayer] || state.players[0];
    el.activePlayerLabel.textContent = active ? active.name : 'Bạn 1';
    el.groupRoster.innerHTML = '';

    state.players.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `group-player-card${idx === state.activePlayer ? ' active' : ''}`;
      btn.innerHTML = `
        <div class="player-meta">
          <span class="turn-dot" aria-hidden="true"></span>
          <span class="player-name">${escapeHtml(p.name)}</span>
        </div>
        <div class="player-stats">
          <span class="stat-wine" title="Số ly đã uống">🍻 <strong>${p.drinks}</strong> ly</span>
          <span class="stat-heart" title="Số câu đã khai thật">😄 <strong>${p.answered}</strong></span>
        </div>
      `;
      btn.addEventListener('click', () => {
        state.activePlayer = idx;
        saveState();
        renderGroupRoster();
        sound.playTick();
      });
      el.groupRoster.appendChild(btn);
    });

    const activeCard = el.groupRoster.children[state.activePlayer];
    if (activeCard && typeof activeCard.scrollIntoView === 'function') {
      activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function advanceTurn(forceRandom = false) {
    const count = state.players.length;
    if (count <= 1) return;

    if (forceRandom || state.turnMode === 'random') {
      let next = Math.floor(Math.random() * count);
      if (next === state.activePlayer && count > 1) {
        next = (next + 1 + Math.floor(Math.random() * (count - 1))) % count;
      }
      state.activePlayer = next;
    } else {
      state.activePlayer = (state.activePlayer + 1) % count;
    }

    saveState();
    renderGroupRoster();
  }

  function spinRandomPlayer() {
    if (state.players.length <= 1) return;
    let ticks = 0;
    const maxTicks = 8;
    const spin = setInterval(() => {
      ticks += 1;
      state.activePlayer = Math.floor(Math.random() * state.players.length);
      renderGroupRoster();
      sound.playTick();
      if (ticks >= maxTicks) {
        clearInterval(spin);
        saveState();
        const chosen = state.players[state.activePlayer];
        sound.playCheerChime();
        showToast(`🎲 Trúng lượt của ${chosen.name}! Chuẩn bị nhé!`);
      }
    }, 75);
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
      standard: 'Phạt bia/rượu ngẫu nhiên: 1–3 ly',
      light: 'Phạt khởi động: 1–2 ly',
      heavy: 'Phạt tới bến: 2–3 ly'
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
        : 'Đã chuyển sang giao diện Tối quán đêm 🌙'
    );
  }

  function renderHistory() {
    el.historyBadge.textContent = state.history.length;
    const totalDrinks = state.players.reduce((sum, p) => sum + p.drinks, 0);
    const totalAnswered = state.players.reduce((sum, p) => sum + p.answered, 0);

    el.historySummary.textContent =
      state.history.length === 0
        ? 'Chưa có lá bài nào được ghi lại'
        : `${totalAnswered} câu khai thật · ${totalDrinks} ly cả bàn đã uống`;

    // Mini leaderboard
    const ranked = [...state.players].sort((a, b) => b.drinks - a.drinks);
    const topDrinker = ranked[0];
    const rankedHonest = [...state.players].sort((a, b) => b.answered - a.answered);
    const topHonest = rankedHonest[0];

    if (totalDrinks === 0 && totalAnswered === 0) {
      el.leaderboardStrip.innerHTML = '🍻 Bàn nhậu mới khởi động — ai sẽ là chiến thần cạn ly đêm nay?';
    } else {
      const parts = [];
      if (topDrinker && topDrinker.drinks > 0) {
        parts.push(`🏆 <strong>Chiến thần cạn ly:</strong> ${escapeHtml(topDrinker.name)} (${topDrinker.drinks} ly)`);
      }
      if (topHonest && topHonest.answered > 0) {
        parts.push(`😄 <strong>Thánh khai thật:</strong> ${escapeHtml(topHonest.name)} (${topHonest.answered} câu)`);
      }
      el.leaderboardStrip.innerHTML = parts.join('<br/>');
    }

    if (state.history.length === 0) {
      el.historyList.innerHTML = `
        <div class="empty-history">
          <p>Những pha khai thật và số ly mỗi người đã uống sẽ được ghi lại tại đây.</p>
        </div>
      `;
      return;
    }

    el.historyList.innerHTML = state.history
      .map((item) => {
        const outcomeClass = item.outcome === 'answered' ? 'answered' : 'penalty';
        const outcomeLabel =
          item.outcome === 'answered' ? '😄 Đã khai thật' : item.outcomeLabel || '🍻 Phạt ly';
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

  function populateCardFace(card) {
    const cat = getCategoryInfo(card.category);
    el.cardCategory.textContent = `${cat.icon} ${cat.label}`;
    el.cardDepth.textContent = card.depth || 'Khá cay';
    el.cardDepth.classList.toggle('deep-high', card.depth === 'Tới bến');
    el.cardQuestion.textContent = card.text;
    el.cardPromptHint.textContent = card.hint ? `Gợi ý: ${card.hint}` : '';
  }

  // --- Core Deck Actions ---
  function drawNextCard() {
    let remaining = getRemainingCards();
    if (remaining.length === 0) {
      const catIds = new Set(getFilteredPool().map((q) => q.id));
      state.drawnIds = state.drawnIds.filter((id) => !catIds.has(id));
      remaining = getRemainingCards();
      showToast('Đã hết bài trong chủ đề — tự động xào lại bộ mới!');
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

    showToast('Đã xào đều bộ bài hội nhậu — chạm để bốc ngay!');
  }

  function resolveCurrentCard(outcome) {
    if (!currentCard || !currentFate) return;
    stopThinkingTimer();

    const player = state.players[state.activePlayer] || state.players[0];
    const cat = getCategoryInfo(currentCard.category);

    let outcomeLabel = '😄 Đã khai thật';
    let toastMsg = `${player.name} đã khai thật cực chất!`;

    if (outcome === 'answered') {
      player.answered += 1;
      sound.playCheerChime();
    } else {
      player.drinks += currentFate.cups;
      outcomeLabel = `🍻 Uống ${currentFate.cups} ly`;
      toastMsg = `1-2-3 DZÔ! ${player.name} uống ${currentFate.cups} ly 🍻`;
      sound.playBeerClink();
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
          ? `Đã trả lời vui vẻ (thoát kèo: ${currentFate.title})`
          : `Chịu phạt: ${currentFate.title}`
    });

    advanceTurn();
    saveState();
    renderHistory();
    showToast(toastMsg);

    drawNextCard();
  }

  // --- Player Editor inside Settings ---
  let draftPlayers = [];

  function renderPlayerEditor() {
    el.playerEditorList.innerHTML = '';
    draftPlayers.forEach((p, idx) => {
      const row = document.createElement('div');
      row.className = 'player-editor-row';

      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 20;
      input.value = p.name;
      input.placeholder = `Tên thành viên ${idx + 1}`;
      input.addEventListener('input', () => {
        draftPlayers[idx].name = input.value;
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-remove-player';
      delBtn.textContent = '✕';
      delBtn.title = 'Xóa thành viên này';
      delBtn.disabled = draftPlayers.length <= 2;
      delBtn.style.opacity = draftPlayers.length <= 2 ? '0.35' : '1';
      delBtn.addEventListener('click', () => {
        if (draftPlayers.length <= 2) return;
        draftPlayers.splice(idx, 1);
        renderPlayerEditor();
      });

      row.appendChild(input);
      row.appendChild(delBtn);
      el.playerEditorList.appendChild(row);
    });

    el.btnAddPlayerRow.disabled = draftPlayers.length >= 10;
    el.btnAddPlayerRow.style.opacity = draftPlayers.length >= 10 ? '0.45' : '1';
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
    draftPlayers = state.players.map((p) => ({ ...p }));
    renderPlayerEditor();
    el.selectTurnMode.value = state.turnMode;
    const radio = document.querySelector(`input[name="penaltyMode"][value="${state.penaltyMode}"]`);
    if (radio) radio.checked = true;
    el.selectTheme.value = state.theme;
    el.selectTimerDuration.value = String(state.timerDuration);
    el.checkAutoDrink.checked = Boolean(state.autoDrinkOnTimeout);
    openModal(el.settingsModal);
  }

  function saveSettings() {
    const cleanedPlayers = draftPlayers.map((p, idx) => ({
      name: (p.name || '').trim() || `Bạn ${idx + 1}`,
      drinks: p.drinks || 0,
      answered: p.answered || 0
    }));

    if (cleanedPlayers.length >= 2) {
      state.players = cleanedPlayers;
      if (state.activePlayer >= state.players.length) {
        state.activePlayer = 0;
      }
    }

    const selectedMode = document.querySelector('input[name="penaltyMode"]:checked');
    const newDuration = parseInt(el.selectTimerDuration.value, 10) || 0;
    const prevDuration = state.timerDuration;

    state.turnMode = el.selectTurnMode.value === 'random' ? 'random' : 'sequential';
    if (selectedMode) state.penaltyMode = selectedMode.value;
    state.theme = el.selectTheme.value === 'light' ? 'light' : 'dark';
    state.timerDuration = newDuration;
    state.autoDrinkOnTimeout = Boolean(el.checkAutoDrink.checked);

    saveState();
    applyTheme(state.theme);
    renderGroupRoster();
    renderDeckMeta();
    renderTimerNav();
    renderHistory();

    if (isCardFlipped && currentCard) {
      renderFate(pickRandomFate());
    }
    closeModal(el.settingsModal);
    if (isCardFlipped && prevDuration !== newDuration) {
      startThinkingTimer();
    }
    showToast('Đã lưu thiết lập hội nhậu!');
  }

  function resetGame() {
    stopThinkingTimer();
    state.players = state.players.map((p) => ({ ...p, drinks: 0, answered: 0 }));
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

    renderGroupRoster();
    renderCategories();
    renderDeckMeta();
    renderHistory();
    closeModal(el.settingsModal);
    sound.playShuffle();
    showToast('Đã làm mới toàn bộ bàn nhậu!');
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
        showToast('Hãy nhập nội dung câu hỏi vui trước nhé!');
        el.customQuestionText.focus();
        return;
      }
      const newCard = {
        id: `party_custom_${Date.now()}`,
        category: el.customCategory.value,
        depth: 'Của hội mình',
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
      showToast('Đã trộn câu hỏi vui của bạn vào bộ bài!');
    } else {
      const cups = Math.min(3, Math.max(1, parseInt(el.customPenaltyCups.value, 10) || 1));
      const title = el.customPenaltyTitle.value.trim() || `Uống ${cups} ly`;
      const desc = el.customPenaltyDesc.value.trim();
      state.customDrinks.push({
        cups,
        badge: '🍻'.repeat(cups),
        title,
        desc: desc || `Thẻ phạt ${cups} ly do hội bạn tự thêm vào đêm nay.`
      });
      saveState();
      el.customPenaltyTitle.value = '';
      el.customPenaltyDesc.value = '';
      closeModal(el.addCardModal);
      showToast(`Đã thêm thẻ phạt ${cups} ly vào vòng quay!`);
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
    if (!isCardFlipped) drawNextCard();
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

  el.btnRandomPlayer.addEventListener('click', spinRandomPlayer);
  el.btnNextPlayer.addEventListener('click', () => {
    advanceTurn(false);
    sound.playTick();
  });
  el.btnManageGroup.addEventListener('click', openSettings);

  el.btnSettings.addEventListener('click', openSettings);
  el.btnAddPlayerRow.addEventListener('click', () => {
    if (draftPlayers.length >= 10) return;
    draftPlayers.push({ name: `Bạn ${draftPlayers.length + 1}`, drinks: 0, answered: 0 });
    renderPlayerEditor();
  });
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
  renderGroupRoster();
  renderCategories();
  renderDeckMeta();
  renderSoundButton();
  renderTimerNav();
  renderTimerUI();
  renderHistory();
})();
