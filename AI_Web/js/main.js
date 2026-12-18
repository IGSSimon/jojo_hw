/* ==========================================================================
   ROYAL CROWN 皇家皇冠娛樂城 - Interactive Front-End Logic (Bootstrap 5.3)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------------------- 1. Static Game Catalog (12 Games) ---------------------- */
  const GAMES = [
    {
      id: 'royal-slot',
      title: '皇家黃金拉霸',
      enTitle: 'Royal Crown 777',
      category: 'slots',
      categoryLabel: '電子老虎機',
      rtp: '97.8%',
      players: 842,
      badge: { text: 'JACKPOT', cls: 'text-bg-warning text-dark' },
      mode: 'slot',
      image: 'assets/images/game-royal-slot.jpg',
      desc: '經典三軸皇冠連線，最高 25 倍派彩模擬體驗。'
    },
    {
      id: 'pharaoh-treasure',
      title: '埃及法老寶藏',
      enTitle: 'Pharaoh Gold',
      category: 'slots',
      categoryLabel: '電子老虎機',
      rtp: '96.9%',
      players: 615,
      badge: { text: 'HOT', cls: 'text-bg-danger' },
      mode: 'slot',
      image: 'assets/images/game-pharaoh.jpg',
      desc: '探索黃金金字塔神殿，解鎖神祕聖甲蟲連環大獎。'
    },
    {
      id: 'zeus-jackpot',
      title: '奧林匹斯雷神彩金',
      enTitle: 'Zeus Lightning',
      category: 'slots',
      categoryLabel: '電子老虎機',
      rtp: '97.4%',
      players: 528,
      badge: { text: 'NEW', cls: 'text-bg-info text-dark' },
      mode: 'slot',
      image: 'assets/images/game-zeus-jackpot.jpg',
      desc: '雷霆倍數隨機降臨，感受高波動彩池的震撼節奏。'
    },
    {
      id: 'neon-777',
      title: '拉斯維加斯霓虹 777',
      enTitle: 'Vegas Neon 777',
      category: 'slots',
      categoryLabel: '電子老虎機',
      rtp: '96.5%',
      players: 419,
      badge: { text: 'HOT', cls: 'text-bg-danger' },
      mode: 'slot',
      image: 'assets/images/game-neon-777.jpg',
      desc: '復古霓虹水果與鑽石符號，流暢節奏適合快速試玩。'
    },
    {
      id: 'vip-baccarat',
      title: '尊榮真人百家樂',
      enTitle: 'VIP Live Baccarat',
      category: 'live',
      categoryLabel: '真人荷官',
      rtp: '98.9%',
      players: 936,
      badge: { text: 'LIVE', cls: 'text-bg-danger' },
      mode: 'roulette',
      image: 'assets/images/game-baccarat.jpg',
      desc: '蒙地卡羅祖母綠賭桌氛圍，體驗極速開牌與高勝率模擬。'
    },
    {
      id: 'european-roulette',
      title: '歐洲幸運輪盤',
      enTitle: 'European Roulette',
      category: 'live',
      categoryLabel: '真人荷官',
      rtp: '97.3%',
      players: 704,
      badge: { text: 'LIVE', cls: 'text-bg-danger' },
      mode: 'roulette',
      image: 'assets/images/game-roulette.jpg',
      desc: '單零歐式轉盤，紅黑雙倍與幸運綠 0 高達 14 倍即時試玩！'
    },
    {
      id: 'dragon-tiger',
      title: '極速龍虎鬥',
      enTitle: 'Speed Dragon Tiger',
      category: 'live',
      categoryLabel: '真人荷官',
      rtp: '96.7%',
      players: 488,
      badge: { text: 'LIVE', cls: 'text-bg-danger' },
      mode: 'roulette',
      image: 'assets/images/game-dragon-tiger.jpg',
      desc: '一牌定勝負的超快節奏，東方神獸視覺對決。'
    },
    {
      id: 'vegas-blackjack',
      title: '拉斯維加斯 21 點',
      enTitle: 'Royal Blackjack',
      category: 'table',
      categoryLabel: '桌面撲克',
      rtp: '99.2%',
      players: 562,
      badge: { text: 'TOP RTP', cls: 'text-bg-success' },
      mode: 'roulette',
      image: 'assets/images/game-blackjack.svg',
      desc: '經典策略紙牌對決，追求最接近 21 點的完美手牌。'
    },
    {
      id: 'texas-holdem',
      title: '德州撲克冠軍賽',
      enTitle: 'Texas Hold’em Pro',
      category: 'table',
      categoryLabel: '桌面撲克',
      rtp: '98.1%',
      players: 631,
      badge: { text: 'HOT', cls: 'text-bg-danger' },
      mode: 'roulette',
      image: 'assets/images/game-poker.jpg',
      desc: '心理博弈與皇家同花順榮耀，高手齊聚虛擬牌桌。'
    },
    {
      id: 'royal-sicbo',
      title: '皇家水晶骰寶',
      enTitle: 'Crystal Sic Bo',
      category: 'table',
      categoryLabel: '桌面撲克',
      rtp: '97.2%',
      players: 376,
      badge: { text: 'NEW', cls: 'text-bg-info text-dark' },
      mode: 'roulette',
      image: 'assets/images/game-sicbo.jpg',
      desc: '紅寶石三骰清脆落盤，大小單雙多元倍率體驗。'
    },
    {
      id: 'premier-football',
      title: '冠軍聯賽虛擬體育',
      enTitle: 'Virtual Champions',
      category: 'sports',
      categoryLabel: '體育電競',
      rtp: '95.8%',
      players: 492,
      badge: { text: 'LIVE', cls: 'text-bg-success' },
      mode: 'roulette',
      image: 'assets/images/game-football.jpg',
      desc: '全天候開賽的虛擬綠茵焦點賽事，即時賠率模擬。'
    },
    {
      id: 'cyber-esports',
      title: '星際電競對決',
      enTitle: 'Cyber Esports Arena',
      category: 'sports',
      categoryLabel: '體育電競',
      rtp: '96.1%',
      players: 358,
      badge: { text: 'NEW', cls: 'text-bg-info text-dark' },
      mode: 'slot',
      image: 'assets/images/game-esports.jpg',
      desc: '賽博龐克電競賽事預測展示，結合酷炫視覺體驗。'
    }
  ];

  const PROMO_CODES = {
    ROYAL2026: { amount: 5000, xp: 500, label: '迎新雙倍體驗金' },
    DAILY2000: { amount: 2000, xp: 200, label: '每日皇家簽到補血包' },
    VIP8888: { amount: 8888, xp: 888, label: '週末尊爵 VIP 返水禮' }
  };

  const VIP_TIERS = [
    { name: '青銅會員 (Bronze)', short: '青銅會員', minXp: 0, nextXp: 2000, nextName: '白銀會員', rebate: '0.5%' },
    { name: '白銀會員 (Silver)', short: '白銀會員', minXp: 2000, nextXp: 6000, nextName: '黃金會員', rebate: '0.8%' },
    { name: '黃金會員 (Gold)', short: '黃金會員', minXp: 6000, nextXp: 15000, nextName: '鑽石貴賓', rebate: '1.2%' },
    { name: '鑽石貴賓 (Diamond)', short: '鑽石貴賓', minXp: 15000, nextXp: 30000, nextName: '皇家黑卡', rebate: '1.8%' },
    { name: '皇家黑卡 (Royal Black)', short: '皇家黑卡', minXp: 30000, nextXp: 30000, nextName: '已達最高尊榮等級', rebate: '2.5%' }
  ];

  const STORAGE_KEY = 'royal_crown_casino_state_v1';
  const ITEMS_PER_PAGE = 8;

  /* ---------------------- 2. Persistent State ---------------------- */
  const defaultState = {
    balance: 10000,
    xp: 450,
    user: null,
    redeemedCodes: [],
    history: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        redeemedCodes: Array.isArray(parsed.redeemedCodes) ? parsed.redeemedCodes : [],
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  let currentCategory = 'all';
  let currentSearch = '';
  let currentPage = 1;
  let activeGameTitle = '皇家黃金拉霸';
  let isSpinning = false;
  let activeTooltips = [];

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  const fmt = (n) => Number(n).toLocaleString('zh-TW');

  /* ---------------------- 3. Toast Helper (Bootstrap Toast) ---------------------- */
  function showToast(title, message, variant = 'gold') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const iconMap = {
      gold: 'bi-stars text-warning',
      success: 'bi-check-circle-fill text-success',
      danger: 'bi-exclamation-triangle-fill text-danger',
      info: 'bi-info-circle-fill text-info'
    };

    const toastEl = document.createElement('div');
    toastEl.className = 'toast align-items-center bg-dark-card border border-gold-subtle text-light shadow-lg';
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');

    toastEl.innerHTML = `
      <div class="toast-header bg-black bg-opacity-50 border-bottom border-gold-subtle text-light">
        <i class="bi ${iconMap[variant] || iconMap.gold} me-2"></i>
        <strong class="me-auto text-gold">${title}</strong>
        <small class="text-secondary">剛剛</small>
        <button type="button" class="btn-close btn-close-white ms-2" data-bs-dismiss="toast" aria-label="關閉"></button>
      </div>
      <div class="toast-body small">${message}</div>
    `;

    container.appendChild(toastEl);
    const toastInstance = new bootstrap.Toast(toastEl, { delay: 3600 });
    toastInstance.show();
    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
  }

  /* ---------------------- 4. UI Sync (Wallet, VIP, Auth) ---------------------- */
  function getVipInfo(xp) {
    let tier = VIP_TIERS[0];
    for (const t of VIP_TIERS) {
      if (xp >= t.minXp) tier = t;
    }
    const isMax = tier.nextXp <= tier.minXp;
    const pct = isMax
      ? 100
      : Math.min(100, Math.round(((xp - tier.minXp) / (tier.nextXp - tier.minXp)) * 100));
    return { tier, pct, isMax };
  }

  function addHistory(action, delta) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('zh-TW', { hour12: false });
    state.history.unshift({ action, delta, time: timeStr });
    if (state.history.length > 10) state.history.pop();
  }

  function syncUI() {
    // Balances
    const balStr = fmt(state.balance);
    ['navBalance', 'walletBalance', 'modalBalance'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = balStr;
    });

    // VIP Info
    const { tier, pct } = getVipInfo(state.xp);
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText('vipCurrentTier', tier.name);
    setText('vipCurrentXp', fmt(state.xp));
    setText('vipNextXp', fmt(tier.nextXp));
    setText('vipNextTierName', tier.nextName);
    setText('vipCurrentRebate', tier.rebate);
    setText('dropdownVipRank', tier.short);
    setText('walletVipTier', tier.short);
    setText('walletVipPct', `${pct}%`);

    const vipBar = document.getElementById('vipProgressBar');
    if (vipBar) {
      vipBar.style.width = `${pct}%`;
      vipBar.textContent = `${pct}%`;
      vipBar.parentElement?.setAttribute('aria-valuenow', String(pct));
    }
    const walletBar = document.getElementById('walletVipBar');
    if (walletBar) walletBar.style.width = `${pct}%`;

    // Auth Controls
    const guestEl = document.getElementById('guestAuthControls');
    const memberEl = document.getElementById('memberAuthControls');
    if (state.user) {
      guestEl?.classList.add('d-none');
      memberEl?.classList.remove('d-none');
      setText('memberNameDisplay', state.user.username);
    } else {
      guestEl?.classList.remove('d-none');
      memberEl?.classList.add('d-none');
    }

    // History List in Offcanvas
    const historyList = document.getElementById('walletHistoryList');
    const historyCountBadge = document.getElementById('historyCountBadge');
    if (historyCountBadge) historyCountBadge.textContent = `${state.history.length} 筆`;
    if (historyList) {
      if (state.history.length === 0) {
        historyList.innerHTML = `
          <li class="list-group-item bg-transparent text-secondary text-center py-4 border-secondary-subtle">
            尚無遊玩或兌換紀錄，快去試玩一局吧！
          </li>`;
      } else {
        historyList.innerHTML = state.history
          .map((item) => {
            const isPos = item.delta >= 0;
            const sign = isPos ? '+' : '';
            const colorCls = isPos ? 'text-success' : 'text-danger';
            return `
              <li class="list-group-item bg-transparent border-secondary-subtle d-flex justify-content-between align-items-center px-1 py-2">
                <div>
                  <div class="text-light">${item.action}</div>
                  <small class="text-secondary">${item.time}</small>
                </div>
                <span class="fw-bold tabular-nums ${colorCls}">${sign}${fmt(item.delta)}</span>
              </li>`;
          })
          .join('');
      }
    }

    saveState();
  }

  /* ---------------------- 5. Game Lobby Render, Filter & Pagination ---------------------- */
  function disposeDynamicTooltips() {
    activeTooltips.forEach((t) => t.dispose());
    activeTooltips = [];
  }

  function renderGames() {
    disposeDynamicTooltips();

    const grid = document.getElementById('gameGrid');
    const emptyEl = document.getElementById('gameEmptyState');
    const paginationEl = document.getElementById('gamePagination');
    if (!grid) return;

    const keyword = currentSearch.trim().toLowerCase();
    const filtered = GAMES.filter((g) => {
      const matchCat = currentCategory === 'all' || g.category === currentCategory;
      const matchSearch =
        !keyword ||
        g.title.toLowerCase().includes(keyword) ||
        g.enTitle.toLowerCase().includes(keyword) ||
        g.categoryLabel.toLowerCase().includes(keyword);
      return matchCat && matchSearch;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyEl?.classList.remove('d-none');
      if (paginationEl) paginationEl.innerHTML = '';
      return;
    }

    emptyEl?.classList.add('d-none');
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageGames = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    grid.innerHTML = pageGames
      .map(
        (g) => `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <div class="card card-casino game-card h-100">
          <div class="game-card-img-wrap">
            <div class="game-card-badges">
              <span class="badge ${g.badge.cls} rounded-pill fw-bold shadow-sm">${g.badge.text}</span>
              <span class="badge bg-dark bg-opacity-75 text-light rounded-pill">
                <i class="bi bi-people-fill text-gold me-1"></i>${g.players}
              </span>
            </div>
            <div class="ratio ratio-16x9">
              <img src="${g.image}" alt="${g.title}" loading="lazy">
            </div>
            <div class="game-play-overlay">
              <button type="button" class="btn btn-gold btn-sm rounded-pill px-4 fw-bold launch-game-btn" data-game-id="${g.id}">
                <i class="bi bi-play-fill me-1"></i>立即試玩
              </button>
            </div>
          </div>
          <div class="card-body d-flex flex-column p-3">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="small text-gold">${g.categoryLabel}</span>
              <span class="small text-secondary"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-bs-title="模擬理論返還率 (Return To Player)：長期統計返還給玩家的虛擬籌碼比例">
                RTP ${g.rtp} <i class="bi bi-info-circle"></i>
              </span>
            </div>
            <h5 class="card-title fw-bold mb-1 fs-6">${g.title}</h5>
            <p class="card-text small text-secondary mb-3 flex-grow-1">${g.desc}</p>
            <button type="button" class="btn btn-outline-gold btn-sm w-100 fw-bold launch-game-btn" data-game-id="${g.id}">
              <i class="bi bi-joystick me-1"></i>進入試玩室
            </button>
          </div>
        </div>
      </div>`
      )
      .join('');

    // Re-initialize tooltips on newly rendered cards
    grid.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
      activeTooltips.push(new bootstrap.Tooltip(el));
    });

    // Render Pagination
    if (paginationEl) {
      if (totalPages <= 1) {
        paginationEl.innerHTML = '';
      } else {
        let html = `
          <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <button class="page-link" type="button" data-page="${currentPage - 1}" aria-label="上一頁">
              <i class="bi bi-chevron-left"></i>
            </button>
          </li>`;
        for (let p = 1; p <= totalPages; p++) {
          html += `
            <li class="page-item ${p === currentPage ? 'active' : ''}">
              <button class="page-link" type="button" data-page="${p}">${p}</button>
            </li>`;
        }
        html += `
          <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <button class="page-link" type="button" data-page="${currentPage + 1}" aria-label="下一頁">
              <i class="bi bi-chevron-right"></i>
            </button>
          </li>`;
        paginationEl.innerHTML = html;
      }
    }
  }

  function selectCategory(cat, label) {
    currentCategory = cat;
    currentPage = 1;

    document.querySelectorAll('#gameCategoryPills .nav-link').forEach((btn) => {
      const isMatch = btn.dataset.category === cat;
      btn.classList.toggle('active', isMatch);
      if (isMatch && !label) label = btn.dataset.label;
    });

    const bc = document.getElementById('lobbyBreadcrumbCurrent');
    if (bc && label) bc.textContent = label;

    renderGames();
  }

  /* ---------------------- 6. Live Jackpot & Winners Table ---------------------- */
  let grandPool = 18452960;
  let majorPool = 2684120;
  let miniPool = 394550;
  let payoutCount = 1294;

  const SAMPLE_PLAYERS = ['Alex***88', 'Gold***King', 'Luna***777', 'Kevin***TW', 'Crown***99', 'Ruby***Star', 'Max***Win', 'Chloe***VIP'];
  const winnersFeed = [
    { player: 'Crown***99', game: '皇家黃金拉霸', bet: 1000, multi: '25.0x', payout: 25000, time: '10:24:18' },
    { player: 'Luna***777', game: '歐洲幸運輪盤', bet: 500, multi: '14.0x', payout: 7000, time: '10:23:45' },
    { player: 'Gold***King', game: '埃及法老寶藏', bet: 1000, multi: '15.0x', payout: 15000, time: '10:22:09' },
    { player: 'Kevin***TW', game: '尊榮真人百家樂', bet: 2000, multi: '2.0x', payout: 4000, time: '10:20:51' },
    { player: 'Ruby***Star', game: '奧林匹斯雷神彩金', bet: 500, multi: '10.0x', payout: 5000, time: '10:19:14' },
    { player: 'Max***Win', game: '德州撲克冠軍賽', bet: 1500, multi: '4.5x', payout: 6750, time: '10:17:32' }
  ];

  function renderWinnersTable(highlightFirst = false) {
    const tbody = document.getElementById('winnersTableBody');
    if (!tbody) return;
    tbody.innerHTML = winnersFeed
      .map((row, idx) => {
        const isHigh = parseFloat(row.multi) >= 10;
        const badgeCls = isHigh ? 'bg-gold text-dark fw-bold' : 'text-bg-success';
        const rowCls = highlightFirst && idx === 0 ? 'winner-row-new' : '';
        return `
          <tr class="${rowCls}">
            <td class="ps-4 fw-semibold">
              <i class="bi bi-person-badge text-gold me-2"></i>${row.player}
            </td>
            <td>${row.game}</td>
            <td class="text-end tabular-nums text-secondary">${fmt(row.bet)}</td>
            <td class="text-center"><span class="badge ${badgeCls} rounded-pill">${row.multi}</span></td>
            <td class="text-end tabular-nums fw-bold text-success">+${fmt(row.payout)}</td>
            <td class="text-end pe-4 small text-secondary tabular-nums">${row.time}</td>
          </tr>`;
      })
      .join('');
  }

  function pushWinnerRecord(player, game, bet, multiLabel, payout) {
    const time = new Date().toLocaleTimeString('zh-TW', { hour12: false });
    winnersFeed.unshift({ player, game, bet, multi: multiLabel, payout, time });
    if (winnersFeed.length > 8) winnersFeed.pop();
    payoutCount += 1;
    const payoutEl = document.getElementById('payoutCount');
    if (payoutEl) payoutEl.textContent = fmt(payoutCount);
    renderWinnersTable(true);
  }

  function simulateRandomWinner() {
    const randomGame = GAMES[Math.floor(Math.random() * GAMES.length)];
    const player = SAMPLE_PLAYERS[Math.floor(Math.random() * SAMPLE_PLAYERS.length)];
    const bets = [200, 500, 1000, 2000];
    const multis = [2, 3.5, 5, 10, 15, 25];
    const bet = bets[Math.floor(Math.random() * bets.length)];
    const multi = multis[Math.floor(Math.random() * multis.length)];
    pushWinnerRecord(player, randomGame.title, bet, `${multi.toFixed(1)}x`, Math.round(bet * multi));
  }

  function startLiveTickers() {
    setInterval(() => {
      grandPool += Math.floor(Math.random() * 145) + 35;
      majorPool += Math.floor(Math.random() * 45) + 10;
      miniPool += Math.floor(Math.random() * 18) + 5;

      const gEl = document.getElementById('jackpotGrand');
      const mEl = document.getElementById('jackpotMajor');
      const miEl = document.getElementById('jackpotMini');
      if (gEl) gEl.textContent = `$ ${fmt(grandPool)}`;
      if (mEl) mEl.textContent = `$ ${fmt(majorPool)}`;
      if (miEl) miEl.textContent = `$ ${fmt(miniPool)}`;
    }, 1800);

    setInterval(() => {
      simulateRandomWinner();
    }, 9000);
  }

  /* ---------------------- 7. Mini-Game Playroom (Slot + Roulette) ---------------------- */
  const SLOT_SYMBOLS = ['👑', '💎', '7️⃣', '🍒', '🍀', '🔔'];

  function openPlayroom(gameTitle = '皇家黃金拉霸', mode = 'slot') {
    activeGameTitle = gameTitle;
    const modalTitle = document.getElementById('gamePlayModalLabel');
    const slotTitle = document.getElementById('slotGameTitle');
    if (modalTitle) modalTitle.textContent = `試玩室 — ${gameTitle}`;
    if (slotTitle) slotTitle.textContent = `${gameTitle} • 虛擬籌碼試玩`;

    const tabBtn = document.getElementById(mode === 'roulette' ? 'rouletteModeTab' : 'slotModeTab');
    if (tabBtn) bootstrap.Tab.getOrCreateInstance(tabBtn).show();

    const modalEl = document.getElementById('gamePlayModal');
    if (modalEl) bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function handleSlotSpin() {
    if (isSpinning) return;
    const betInput = document.querySelector('input[name="slotBet"]:checked');
    const bet = Number(betInput ? betInput.value : 100);

    if (state.balance < bet) {
      showToast('虛擬籌碼不足', '請點擊右上角「錢包」免費領取 +2,000 籌碼！', 'danger');
      return;
    }

    isSpinning = true;
    state.balance -= bet;
    state.xp += bet;
    syncUI();

    const btn = document.getElementById('spinSlotBtn');
    const spinner = document.getElementById('slotSpinner');
    const btnText = document.getElementById('slotBtnText');
    const banner = document.getElementById('slotResultBanner');
    const reels = [0, 1, 2].map((i) => document.getElementById(`reel${i}`));

    btn.disabled = true;
    spinner.classList.remove('d-none');
    btnText.textContent = '旋轉開獎中...';
    banner.innerHTML = '<span class="text-warning">滾輪高速運轉中，祝您好運！</span>';
    reels.forEach((r) => {
      r.classList.remove('win-glow');
      r.classList.add('spinning');
    });

    const animTimer = setInterval(() => {
      reels.forEach((r) => {
        r.textContent = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      });
    }, 85);

    setTimeout(() => {
      clearInterval(animTimer);
      const res = [0, 1, 2].map(() => SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)]);
      reels.forEach((r, i) => {
        r.classList.remove('spinning');
        r.textContent = res[i];
      });

      let multi = 0;
      if (res[0] === res[1] && res[1] === res[2]) {
        if (res[0] === '👑') multi = 25;
        else if (res[0] === '💎') multi = 15;
        else if (res[0] === '7️⃣') multi = 10;
        else multi = 5;
      } else if (res[0] === res[1] || res[1] === res[2] || res[0] === res[2]) {
        multi = 1.8;
      }

      if (multi > 0) {
        const winAmount = Math.round(bet * multi);
        state.balance += winAmount;
        addHistory(`${activeGameTitle} (${multi}x)`, winAmount - bet);
        reels.forEach((r) => r.classList.add('win-glow'));
        banner.innerHTML = `<span class="text-gold fw-bold fs-6">🎉 恭喜中獎！獲得 ${multi}x 派彩 +${fmt(winAmount)} 虛擬籌碼！</span>`;
        showToast('拉霸機中獎！', `您於「${activeGameTitle}」贏得 ${fmt(winAmount)} 虛擬籌碼（${multi}x）！`, 'gold');
        pushWinnerRecord(state.user ? state.user.username : '您 (Guest)', activeGameTitle, bet, `${multi.toFixed(1)}x`, winAmount);
      } else {
        addHistory(`${activeGameTitle} (未連線)`, -bet);
        banner.innerHTML = '<span class="text-secondary">差一點就連線了，再轉一次試試手氣！</span>';
      }

      syncUI();
      btn.disabled = false;
      spinner.classList.add('d-none');
      btnText.innerHTML = '<i class="bi bi-play-fill me-1"></i>立即旋轉 SPIN';
      isSpinning = false;
    }, 1050);
  }

  const RED_NUMBERS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

  function handleRouletteSpin() {
    if (isSpinning) return;
    const bet = Number(document.querySelector('input[name="rouletteBet"]:checked')?.value || 200);
    const pick = document.querySelector('input[name="roulettePick"]:checked')?.value || 'red';

    if (state.balance < bet) {
      showToast('虛擬籌碼不足', '請點擊右上角「錢包」免費領取 +2,000 籌碼！', 'danger');
      return;
    }

    isSpinning = true;
    state.balance -= bet;
    state.xp += bet;
    syncUI();

    const btn = document.getElementById('spinRouletteBtn');
    const spinner = document.getElementById('rouletteSpinner');
    const btnText = document.getElementById('rouletteBtnText');
    const wheel = document.getElementById('rouletteWheelBadge');
    const numEl = document.getElementById('rouletteNumber');
    const labelEl = document.getElementById('rouletteColorLabel');
    const banner = document.getElementById('rouletteResultBanner');

    btn.disabled = true;
    spinner.classList.remove('d-none');
    btnText.textContent = '轉盤滾動中...';
    wheel.className = 'roulette-display mx-auto my-3 d-flex flex-column align-items-center justify-content-center rounded-circle spinning';
    labelEl.textContent = 'SPINNING';
    banner.innerHTML = '<span class="text-warning">象牙球旋轉落位中...</span>';

    const ticker = setInterval(() => {
      numEl.textContent = String(Math.floor(Math.random() * 37));
    }, 75);

    setTimeout(() => {
      clearInterval(ticker);
      const rolled = Math.floor(Math.random() * 37); // 0..36
      const color = rolled === 0 ? 'green' : RED_NUMBERS.has(rolled) ? 'red' : 'black';
      const colorText = color === 'green' ? 'GREEN 0' : color === 'red' ? 'RED 紅' : 'BLACK 黑';

      wheel.classList.remove('spinning');
      wheel.classList.add(`roulette-${color}`);
      numEl.textContent = String(rolled);
      labelEl.textContent = colorText;

      if (color === pick) {
        const multi = color === 'green' ? 14 : 2;
        const winAmount = bet * multi;
        state.balance += winAmount;
        addHistory(`幸運輪盤 (${colorText} ${multi}x)`, winAmount - bet);
        banner.innerHTML = `<span class="text-gold fw-bold fs-6">🎉 猜中 ${colorText}（${rolled} 號）！派彩 +${fmt(winAmount)} 籌碼！</span>`;
        showToast('輪盤命中！', `開出 ${rolled} (${colorText})，恭喜贏得 ${fmt(winAmount)} 虛擬籌碼！`, 'success');
        pushWinnerRecord(state.user ? state.user.username : '您 (Guest)', '歐洲幸運輪盤', bet, `${multi.toFixed(1)}x`, winAmount);
      } else {
        addHistory(`幸運輪盤 (開出 ${rolled})`, -bet);
        banner.innerHTML = `<span class="text-secondary">開出 ${rolled} (${colorText})，下次一定中！</span>`;
      }

      syncUI();
      btn.disabled = false;
      spinner.classList.add('d-none');
      btnText.innerHTML = '<i class="bi bi-arrow-repeat me-1"></i>開始轉盤';
      isSpinning = false;
    }, 1150);
  }

  /* ---------------------- 8. Promo Redemption & Auth ---------------------- */
  function redeemCode(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) {
      showToast('請輸入代碼', '請輸入有效的虛擬活動代碼（如 ROYAL2026）。', 'info');
      return;
    }
    const promo = PROMO_CODES[code];
    if (!promo) {
      showToast('無效的優惠代碼', `找不到代碼「${code}」，可嘗試 ROYAL2026、DAILY2000 或 VIP8888。`, 'danger');
      return;
    }
    if (state.redeemedCodes.includes(code)) {
      showToast('代碼已兌換過', `您已經兌換過「${code}」，歡迎嘗試其他活動代碼或每日免費領籌碼！`, 'info');
      return;
    }

    state.redeemedCodes.push(code);
    state.balance += promo.amount;
    state.xp += promo.xp;
    addHistory(`兌換優惠碼 ${code}`, promo.amount);
    syncUI();
    showToast('兌換成功！', `${promo.label}已入帳 +${fmt(promo.amount)} 虛擬籌碼與 +${promo.xp} VIP 經驗！`, 'success');
  }

  /* ---------------------- 9. Event Listeners & Init ---------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    // Initialize Static Popovers
    document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => {
      new bootstrap.Popover(el);
    });

    // Render Initial Data
    syncUI();
    renderGames();
    renderWinnersTable(false);
    startLiveTickers();

    // Category Pills Click
    document.getElementById('gameCategoryPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-category]');
      if (!btn) return;
      selectCategory(btn.dataset.category, btn.dataset.label);
    });

    // Navbar & Footer Category Jump Links
    document.querySelectorAll('[data-category-jump]').forEach((link) => {
      link.addEventListener('click', () => {
        selectCategory(link.dataset.categoryJump);
      });
    });

    // Search Input & Clear
    const searchInput = document.getElementById('gameSearchInput');
    searchInput?.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      currentPage = 1;
      renderGames();
    });
    document.getElementById('clearSearchBtn')?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      currentSearch = '';
      currentPage = 1;
      renderGames();
    });

    // Pagination Click
    document.getElementById('gamePagination')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-page]');
      if (!btn || btn.closest('.disabled')) return;
      currentPage = Number(btn.dataset.page);
      renderGames();
      document.getElementById('lobby')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Launch Mini-Game from Game Cards (Event Delegation)
    document.getElementById('gameGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.launch-game-btn');
      if (!btn) return;
      const game = GAMES.find((g) => g.id === btn.dataset.gameId);
      if (game) openPlayroom(game.title, game.mode);
    });

    // Hero & Member Quick Launch Buttons
    document.getElementById('heroPlaySlotBtn')?.addEventListener('click', () => openPlayroom('皇家黃金拉霸', 'slot'));
    document.getElementById('heroPlayRouletteBtn')?.addEventListener('click', () => openPlayroom('歐洲幸運輪盤', 'roulette'));
    document.getElementById('openQuickSlotBtn')?.addEventListener('click', () => openPlayroom('皇家黃金拉霸', 'slot'));

    // Slot & Roulette Spin Buttons
    document.getElementById('spinSlotBtn')?.addEventListener('click', handleSlotSpin);
    document.getElementById('spinRouletteBtn')?.addEventListener('click', handleRouletteSpin);

    // Simulate Winner Button
    document.getElementById('simulateWinnerBtn')?.addEventListener('click', () => {
      simulateRandomWinner();
      showToast('排行榜已更新', '已模擬新增一筆即時大獎派彩紀錄。', 'info');
    });

    // Wallet: Claim Free Chips & Reset
    document.getElementById('claimFreeChipsBtn')?.addEventListener('click', () => {
      state.balance += 2000;
      addHistory('每日免費補充籌碼', 2000);
      syncUI();
      showToast('籌碼已入帳', '成功領取 +2,000 免費虛擬籌碼！', 'success');
    });

    document.getElementById('resetWalletBtn')?.addEventListener('click', () => {
      state.balance = 10000;
      state.xp = 450;
      state.redeemedCodes = [];
      state.history = [];
      syncUI();
      showToast('已重置展示狀態', '虛擬籌碼已恢復為初始 10,000，優惠碼可重新測試。', 'info');
    });

    // Wallet: Redeem Promo Code
    const promoInput = document.getElementById('promoCodeInput');
    document.getElementById('redeemPromoBtn')?.addEventListener('click', () => {
      redeemCode(promoInput?.value);
      if (promoInput) promoInput.value = '';
    });

    // Promotions: Copy Code & Open Detail Modal
    document.querySelectorAll('.copy-promo-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.code;
        try {
          await navigator.clipboard.writeText(code);
        } catch {
          // Fallback silently if clipboard API is unavailable
        }
        if (promoInput) promoInput.value = code;
        showToast('已複製優惠碼', `優惠碼 <strong>${code}</strong> 已複製並自動填入虛擬錢包兌換欄！`, 'gold');
      });
    });

    let activePromoModalCode = 'ROYAL2026';
    const promoModalEl = document.getElementById('promoModal');
    document.querySelectorAll('.promo-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePromoModalCode = btn.dataset.code;
        document.getElementById('promoModalTitle').textContent = btn.dataset.title;
        document.getElementById('promoModalBonus').textContent = `+${btn.dataset.bonus}`;
        document.getElementById('promoModalDesc').textContent = btn.dataset.desc;
        document.getElementById('promoModalCode').textContent = activePromoModalCode;
        bootstrap.Modal.getOrCreateInstance(promoModalEl).show();
      });
    });

    document.getElementById('promoModalClaimBtn')?.addEventListener('click', () => {
      redeemCode(activePromoModalCode);
      bootstrap.Modal.getOrCreateInstance(promoModalEl).hide();
    });

    // Auth Modal: Sync initial tab (Login vs Register)
    document.getElementById('authModal')?.addEventListener('show.bs.modal', (event) => {
      const trigger = event.relatedTarget;
      const targetTab = trigger?.getAttribute('data-auth-tab');
      if (targetTab === 'register') {
        bootstrap.Tab.getOrCreateInstance(document.getElementById('register-tab')).show();
      } else if (targetTab === 'login') {
        bootstrap.Tab.getOrCreateInstance(document.getElementById('login-tab')).show();
      }
    });

    // Bootstrap 5 Constraint Validation: Login Form
    const loginForm = document.getElementById('loginForm');
    loginForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!loginForm.checkValidity()) {
        loginForm.classList.add('was-validated');
        return;
      }
      const username = document.getElementById('loginUsername').value.trim();
      state.user = { username };
      syncUI();
      bootstrap.Modal.getOrCreateInstance(document.getElementById('authModal')).hide();
      loginForm.reset();
      loginForm.classList.remove('was-validated');
      showToast('歡迎回來！', `尊榮會員 <strong>${username}</strong> 模擬登入成功。`, 'success');
    });

    // Bootstrap 5 Constraint Validation: Register Form
    const registerForm = document.getElementById('registerForm');
    registerForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!registerForm.checkValidity()) {
        registerForm.classList.add('was-validated');
        return;
      }
      const username = document.getElementById('regUsername').value.trim();
      state.user = { username };
      state.balance += 3000;
      state.xp += 300;
      addHistory('新會員註冊迎新禮', 3000);
      syncUI();
      bootstrap.Modal.getOrCreateInstance(document.getElementById('authModal')).hide();
      registerForm.reset();
      registerForm.classList.remove('was-validated');
      showToast('註冊成功！', `歡迎 <strong>${username}</strong>！已贈送 +3,000 迎新虛擬籌碼。`, 'gold');
    });

    // Logout
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
      state.user = null;
      syncUI();
      showToast('已登出帳號', '您已切換回訪客試玩模式，虛擬籌碼仍會保留於本機。', 'info');
    });
  });
})();
