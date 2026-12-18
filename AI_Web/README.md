# ROYAL CROWN 皇家皇冠娛樂城（Bootstrap 5 Online Casino 前端展示）

![ROYAL CROWN 主視覺](./assets/images/hero-welcome.jpg)

本專案為前端網頁技術實作作品，以 **Online Casino（線上博弈娛樂城）** 為主題，使用 **Bootstrap 5.3** 結合自訂黑金奢華暗黑風格，完整示範響應式網頁排版、各式 Bootstrap 5 互動元件與純前端虛擬籌碼體驗。

> **合規與教學聲明**  
> 本網站為純前端 UI/UX 展示與教學作品，所有遊戲籌碼、派彩與 VIP 經驗值皆透過瀏覽器 `localStorage` 進行虛擬模擬，**不涉及任何真實金流、儲值或實際博弈行為**。

---

## 主要功能特色

- **奢華黑金深色視覺與 Parallax 視差捲動**：以 Bootstrap 5.3 原生 `data-bs-theme="dark"` 搭配黑曜石深藍、香檳金與祖母綠配色，整合 GPU 加速 Hero 輪播視差、兩組全寬賭場視差轉場帶、多層花色浮水印與 Scroll Reveal 進場動畫。
- **互動遊戲大廳（12 款遊戲）**：支援 **分類頁籤（Nav Pills）**、**關鍵字即時搜尋（Input Group）**、**動態麵包屑（Breadcrumb）** 與 **分頁切換（Pagination）**。
- **雙模式迷你互動試玩室（Modal）**：
  - 顯示所選遊戲封面縮圖與 RTP 資訊條，並內建 **Web Audio API 模擬音效與靜音開關**。
  - **豪華 3 軸拉霸機（Royal Slot）**：可選 100 / 500 / 1,000 下注額，最高 25 倍模擬派彩。
  - **幸運紅黑輪盤（Lucky Roulette）**：紅 / 黑 2 倍、幸運綠 `0` 14 倍即時開獎。
- **我的虛擬錢包（Offcanvas）**：
  - 初次開啟贈送 `10,000` 虛擬籌碼並持久保存於 `localStorage`。
  - 隨時可免費領取 `+2,000` 體驗籌碼、查看最近 10 筆異動紀錄，或一鍵重置狀態。
  - 支援兌換虛擬優惠代碼：`ROYAL2026`（+5,000）、`DAILY2000`（+2,000）、`VIP8888`（+8,888）。
- **即時大獎排行榜 & VIP 會員制度**：模擬每秒遞增彩金池與即時派彩榜單（玩家中獎亦會同步上榜），每次下注自動累積 VIP 經驗值並推進升級進度條。
- **會員登入 / 註冊驗證（Modal）**：使用 Floating Labels 搭配 Bootstrap 5 原生表單驗證（Constraint Validation）。

---

## Bootstrap 5.3 元件應用一覽

本網站共整合 20 項 Bootstrap 5 元件與工具，完整對照表請見 [docs/bootstrap5-components.md](./docs/bootstrap5-components.md)：

- **導覽與佈局**：Grid System (RWD)、Dark Mode (`data-bs-theme="dark"`)、Sticky Navbar（含手機版點擊自動收合）、ScrollSpy (`data-bs-spy="scroll"`)、Dropdown、Breadcrumb、Navs & Pills/Tabs、Pagination
- **視覺與內容**：Carousel（淡入淡出輪播）、Cards、Ratio (`16x9`)、Badges、Responsive Table、Accordion（FAQ）
- **互動與回饋**：Modal、Offcanvas、Dismissible Alert、Toast、Animated Progress Bar、Tooltip、Popover、Floating Labels / Input Group / Form Validation / Spinners

---

## 專案目錄結構

```text
AI_Web/
├── index.html                      # 主網頁入口（Bootstrap 5.3 + Bootstrap Icons CDN）
├── css/
│   └── style.css                   # 黑金賭場主題樣式、光暈按鈕、拉霸與輪盤動畫
├── js/
│   ├── data.js                     # 遊戲目錄、優惠碼、VIP 等級與初始榜單設定資料
│   └── main.js                     # 遊戲篩選分頁、虛擬錢包、試玩室音效、Parallax 與 Scroll Reveal
├── assets/
│   └── images/                     # 12 張輕量化黑金賭場圖檔（共 1.37 MB）+ 1 張 21 點 SVG 封面
├── docs/
│   ├── spec.md                     # 網站設計規格書
│   └── bootstrap5-components.md    # Bootstrap 5 元件應用對照清單
└── README.md                       # 本說明文件
```

---

## 預覽與執行方式

本專案為純靜態前端網站，無需安裝 Node.js 或任何建置工具：

1. 直接使用現代瀏覽器（Chrome / Edge / Safari / Firefox）開啟 `index.html`。
2. 或於 VS Code 開啟專案並啟動 **Live Server** 檢視。
3. （需保持網際網路連線以載入 Bootstrap 5.3.3 CDN、Bootstrap Icons 與 Google Fonts。）

---

## 相關文件

- [網站規格書 (docs/spec.md)](./docs/spec.md)
- [Bootstrap 5 元件對照表 (docs/bootstrap5-components.md)](./docs/bootstrap5-components.md)
