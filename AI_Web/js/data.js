/* ==========================================================================
   ROYAL CROWN 皇家皇冠娛樂城 - Static Catalog & Configuration Data
   ========================================================================== */

window.CASINO_DATA = {
  ITEMS_PER_PAGE: 8,
  STORAGE_KEY: 'royal_crown_casino_state_v1',

  GAMES: [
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
  ],

  PROMO_CODES: {
    ROYAL2026: { amount: 5000, xp: 500, label: '迎新雙倍體驗金' },
    DAILY2000: { amount: 2000, xp: 200, label: '每日皇家簽到補血包' },
    VIP8888: { amount: 8888, xp: 888, label: '週末尊爵 VIP 返水禮' }
  },

  VIP_TIERS: [
    { name: '青銅會員 (Bronze)', short: '青銅會員', minXp: 0, nextXp: 2000, nextName: '白銀會員', rebate: '0.5%' },
    { name: '白銀會員 (Silver)', short: '白銀會員', minXp: 2000, nextXp: 6000, nextName: '黃金會員', rebate: '0.8%' },
    { name: '黃金會員 (Gold)', short: '黃金會員', minXp: 6000, nextXp: 15000, nextName: '鑽石貴賓', rebate: '1.2%' },
    { name: '鑽石貴賓 (Diamond)', short: '鑽石貴賓', minXp: 15000, nextXp: 30000, nextName: '皇家黑卡', rebate: '1.8%' },
    { name: '皇家黑卡 (Royal Black)', short: '皇家黑卡', minXp: 30000, nextXp: 30000, nextName: '已達最高尊榮等級', rebate: '2.5%' }
  ],

  SAMPLE_PLAYERS: ['Alex***88', 'Gold***King', 'Luna***777', 'Kevin***TW', 'Crown***99', 'Ruby***Star', 'Max***Win', 'Chloe***VIP'],

  INITIAL_WINNERS: [
    { player: 'Crown***99', game: '皇家黃金拉霸', bet: 1000, multi: '25.0x', payout: 25000, time: '10:24:18' },
    { player: 'Luna***777', game: '歐洲幸運輪盤', bet: 500, multi: '14.0x', payout: 7000, time: '10:23:45' },
    { player: 'Gold***King', game: '埃及法老寶藏', bet: 1000, multi: '15.0x', payout: 15000, time: '10:22:09' },
    { player: 'Kevin***TW', game: '尊榮真人百家樂', bet: 2000, multi: '2.0x', payout: 4000, time: '10:20:51' },
    { player: 'Ruby***Star', game: '奧林匹斯雷神彩金', bet: 500, multi: '10.0x', payout: 5000, time: '10:19:14' },
    { player: 'Max***Win', game: '德州撲克冠軍賽', bet: 1500, multi: '4.5x', payout: 6750, time: '10:17:32' }
  ],

  SLOT_SYMBOLS: ['👑', '💎', '7️⃣', '🍒', '🍀', '🔔'],
  RED_NUMBERS: [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]
};
