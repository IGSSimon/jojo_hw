# Online Casino 線上博弈主題網站 — 網站規格書

> **文件版本**：v1.0（討論初稿）  
> **建立日期**：2026-12-18  
> **適用框架**：Bootstrap 5.3 + HTML5 + CSS3 + Vanilla JavaScript  
> **定位聲明**：本專案為前端網頁技術教學與作品展示，所有籌碼、獎金與下注流程皆為純前端虛擬數值模擬（`localStorage`），不涉及任何真實金流或實際博弈行為。

---

## 1. 專案概述與目標

打造一個以 **Online Casino（線上博弈娛樂城）** 為主題的響應式前端網站，核心目標為：
1. **完整展現 Bootstrap 5 各式元件**：將 Bootstrap 5 的佈局、導覽、表單、回饋與互動元件自然融入實際情境中（詳細清單請見 [bootstrap5-components.md](./bootstrap5-components.md)）。
2. **高質感視覺設計**：結合 Bootstrap 5.3 原生深色主題（`data-bs-theme="dark"`）與自訂黑金奢華賭場風格（Luxury Dark Casino）。
3. **擬真前端互動體驗**：提供遊戲分類篩選、即時搜尋、虛擬籌碼錢包、表單驗證與可實際點擊試玩的迷你虛擬籌碼小遊戲。
4. **RWD 響應式相容**：完整適配桌面（Desktop）、平板（Tablet）與手機（Mobile）裝置。

---

## 2. 品牌與視覺設計規範

### 2.1 品牌識別（暫定，可調整）
- **品牌名稱**：**ROYAL CROWN 皇家皇冠娛樂城**
- **標語（Slogan）**：*Experience the Royal Thrill — 尊爵娛樂，極致體驗*
- **語系**：繁體中文為主，搭配常見國際賭場英文術語（如 `JACKPOT`、`LIVE`、`RTP`、`VIP`）。

### 2.2 色彩系統（Color Palette）

| 用途 | 色彩名稱 | HEX 色碼 | 說明 |
| :--- | :--- | :--- | :--- |
| 主背景 | 黑曜石深藍黑 | `#0A0E17` | 頁面底色，營造沉浸式夜間娛樂氛圍 |
| 卡片／面板背景 | 午夜深灰藍 | `#131A2A` | 卡片、Modal、Offcanvas 容器底色 |
| 品牌強調色 | 香檳金 / 亮金 | `#D4AF37` / `#F7D774` | 主按鈕、標題點綴、邊框光暈、VIP 標章 |
| 輔助強調色 | 賭桌祖母綠 | `#0F5132` / `#198754` | 勝率、在線狀態、正向獎金數值 |
| 警示／熱門色 | 霓虹紅 | `#E63946` | `HOT`、`LIVE` 徽章與 18+ 提示 |
| 主要文字 | 柔和白 | `#F8F9FA` | 標題與主要內文 |
| 次要文字 | 霧銀灰 | `#ADB5BD` | 輔助說明、表格次要資訊 |

### 2.3 字體規範（Typography）
- **展示標題／數字獎池**：`Cinzel` / `Playfair Display`（搭配 `tabular-nums` 等寬數字防止跑動跳位）
- **中文內文**：`Noto Sans TC`, system-ui, sans-serif
- **圖示庫**：Bootstrap Icons（`bi-*`）

---

## 3. 網站資訊架構（Sitemap & Flow）

```mermaid
flowchart TD
    A["頂部 18+ 合規與教學聲明列 (Alert)"] --> B["頂部固定導覽列 (Navbar + Dropdown + 籌碼餘額)"]
    B --> C["首頁主視覺輪播 (Carousel) + 即時累積彩金 Jackpot"]
    C --> D["遊戲大廳 (Breadcrumb + Tabs/Pills + 搜尋列 + Cards + Pagination)"]
    D --> E["即時大獎排行榜 (Responsive Table + Badges)"]
    E --> F["精選優惠活動 (Cards + 活動詳情 Modal)"]
    F --> G["VIP 會員等級制度 (Progress Bar + 等級 Cards + Tooltips)"]
    G --> H["常見問題與理性娛樂說明 (Accordion)"]
    H --> I["頁尾資訊區 (Footer + 模擬支付方式 + 18+ 警語)"]

    B -.-> M1["會員登入 / 註冊 (Modal + Form Validation)"]
    B -.-> M2["我的虛擬錢包 (Offcanvas + 每日領籌碼 + 紀錄)"]
    D -.-> M3["迷你遊戲試玩視窗 (Modal + 虛擬籌碼互動)"]
    M1 & M2 & M3 -.-> T["即時狀態通知 (Toast)"]
```

---

## 4. 頁面區塊與功能規格

### 4.1 頂部聲明列與導覽列（Header & Navbar）
- **可關閉聲明列**：以 Bootstrap `Alert` 標示「本網站為前端教學展示，未滿 18 歲請勿進入，所有籌碼均為虛擬模擬」。
- **固定導覽列（Sticky Navbar）**：
  - 左側：品牌 Logo（皇冠圖示 + ROYAL CROWN）。
  - 中央：導覽連結（首頁、遊戲大廳 `Dropdown` 分類、優惠活動、VIP 俱樂部、常見問題）。
  - 右側：虛擬籌碼餘額按鈕（點擊開啟右側 `Offcanvas` 錢包）、「登入 / 註冊」按鈕（點擊開啟 `Modal`）。
  - 行動版：自動收合為漢堡選單（`navbar-toggler`）。

### 4.2 主視覺輪播與彩金池（Hero Carousel & Jackpot Ticker）
- **3 頁主題輪播（Carousel）**：
  1. 新會員首存加碼迎新禮包（虛擬體驗金活動）
  2. 真人荷官 VIP 百家樂與 21 點尊榮廳
  3. 百萬累積大獎（Progressive Jackpot）老虎機錦標賽
- **即時跳動累積彩池條**：以動態遞增數字呈現 `GRAND`、`MAJOR`、`MINI` 三級虛擬獎池。

### 4.3 遊戲大廳（Game Lobby）
- **分類導覽**：使用 `Nav Pills / Tabs` 切換分類（全部遊戲 / 老虎機 Slots / 真人荷官 Live / 桌面撲克 Table / 體育電競 Sports）。
- **關鍵字搜尋列**：使用 `Input Group` 即時過濾遊戲名稱。
- **遊戲卡片網格（12+ 款主題遊戲）**：
  - 範例遊戲：皇家黃金拉霸、埃及法老寶藏、尊榮真人百家樂、拉斯維加斯 21 點、歐洲幸運輪盤、德州撲克大賽、極速骰寶、龍虎鬥等。
  - 每張卡片含：固定比例封面圖（`ratio`）、狀態徽章（`HOT` / `NEW` / `JACKPOT` / `LIVE`）、RTP 返還率提示（`Tooltip`）、「立即試玩」按鈕。
- **分頁器（Pagination）**：支援每頁顯示固定數量卡片並切換頁碼。

### 4.4 即時大獎排行榜（Live Winners Table）
- 使用 `table-responsive` + `table-dark` + `table-hover` 顯示近期虛擬中獎玩家（匿名 ID、遊戲名稱、下注籌碼、倍率徽章、贏得獎金與時間）。
- 可搭配定時器模擬新中獎紀錄動態插入，並支援使用者自己在試玩中獎時同步寫入排行榜。

### 4.5 優惠活動專區（Promotions）
- 3～4 張精選優惠卡片（迎新體驗金、每日簽到禮、週末返水回饋、好友邀請禮）。
- 點擊「查看詳情」開啟規則 `Modal`；點擊「複製優惠碼」可複製代碼並觸發右下角 `Toast` 通知。

### 4.6 VIP 會員俱樂部（VIP Club）
- **個人 VIP 進度看板**：顯示目前會員等級（青銅 → 白銀 → 黃金 → 鑽石 → 皇家黑卡）與 `Progress Bar` 升級進度條，隨試玩累積投注量自動提升。
- **等級權益卡片**：條列各等級專屬虛擬返水比例與禮遇，並附帶 `Popover` 說明細則。

### 4.7 常見問題與合規頁尾（FAQ & Footer）
- **FAQ 手風琴（Accordion）**：涵蓋「虛擬籌碼如何領取？」「遊戲公平性 RNG 說明」「VIP 等級計算方式」「理性娛樂與 18+ 聲明」。
- **Footer**：站點快速連結、模擬支援支付圖示（僅圖示展示）、版權宣告與 18+ 警語。

### 4.8 互動彈窗與側邊面板（Modals, Offcanvas & Toasts）
1. **登入 / 註冊 Modal**：使用 `Nav Tabs` 切換登入與註冊表單，套用 `Floating Labels` 與 Bootstrap 5 原生表單驗證（`needs-validation`）。
2. **我的虛擬錢包 Offcanvas**：顯示目前虛擬籌碼餘額、一鍵領取「每日免費 +2,000 籌碼」按鈕、以及最近 10 筆試玩盈虧紀錄（儲存於 `localStorage`）。
3. **迷你試玩遊戲 Modal（待確認是否啟用）**：
   - **豪華 3 軸拉霸機（Royal Slot）**：選擇單次下注額（100 / 500 / 1,000），點擊 SPIN 觸發滾輪動畫與 `Spinner` 狀態，依符號連線結果派發獎金並觸發 `Toast`。
   - **幸運紅黑輪盤 / 比大小（選配）**：快速下注紅/黑/幸運 0 或比大小，體驗多樣博弈互動。

---

## 5. 建議專案目錄結構

```text
20261218張凱富/
├── docs/
│   ├── spec.md                     # 本文件：網站主規格書
│   └── bootstrap5-components.md    # Bootstrap 5 元件應用對照清單
├── index.html                      # 主網站頁面（若採多頁式將再擴充子頁）
├── css/
│   └── style.css                   # 黑金賭場主題樣式與客製化動畫
├── js/
│   └── main.js                     # 遊戲資料、篩選邏輯、虛擬錢包與互動小遊戲
└── assets/
    └── images/                     # 輪播圖與遊戲封面圖片素材
```

---

## 6. 驗收與測試標準

1. **畫面與響應式**：在 `1440px`（桌機）、`768px`（平板）、`375px`（手機）下皆無破版或水平溢位。
2. **Bootstrap 5 元件正常運作**：Navbar 收合、Carousel 輪播、Tabs 切換、Modal、Offcanvas、Accordion、Toast、Tooltip、Popover、表單驗證皆運作正常。
3. **前端程式品質**：瀏覽器 Console 無 JavaScript 錯誤、無 404 遺失資源。
4. **資料持久性**：重新整理頁面後，虛擬籌碼餘額與遊玩紀錄能正確透過 `localStorage` 保留。

---

## 7. 待討論與確認項目

在正式開發前，請確認以下規格偏好：

- [ ] **1. 網站架構**：單頁式（One-Page）還是 多頁式（首頁、遊戲大廳、優惠、VIP 獨立 HTML）？
- [ ] **2. Bootstrap 5 載入方式**：CDN 載入（推薦）還是下載到本地 `vendor/` 資料夾？
- [ ] **3. 圖片視覺素材**：是否使用 AI 生成一套統一風格的黑金賭場圖片存於 `assets/images/`？
- [ ] **4. 迷你互動試玩小遊戲**：是否內建拉霸機／輪盤試玩 Modal？
- [ ] **5. 品牌名稱與課程特定規範**：品牌名是否採用 *ROYAL CROWN 皇家皇冠娛樂城*？是否有老師規定的必備項目？
