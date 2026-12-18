# Bootstrap 5 元件應用對照清單

本文件整理網站中預計使用的 **Bootstrap 5.3 元件與工具類**，方便規劃討論與後續驗收對照。

---

## 元件應用總覽表（共 20 項）

| 編號 | 元件類別 | Bootstrap 5 元件名稱 | 核心 Class / 屬性 | 網站應用位置與用途 |
| :---: | :--- | :--- | :--- | :--- |
| 01 | 佈局 | **Grid System** | `.container`, `.row`, `.col-*`, `.g-*` | 全站 RWD 響應式網格（遊戲大廳 1/2/3/4 欄自適應） |
| 02 | 佈局 | **Utilities & Dark Mode** | `data-bs-theme="dark"`, `.d-flex`, `.gap-*` | 全站深色主題基底、間距與彈性對齊 |
| 03 | 導覽 | **Navbar** | `.navbar`, `.navbar-expand-lg`, `.sticky-top` | 頂部固定導覽列、行動版漢堡收合選單 |
| 04 | 導覽 | **Dropdown** | `.dropdown`, `.dropdown-menu`, `data-bs-toggle="dropdown"` | 導覽列「遊戲分類」下拉選單、會員快速選單 |
| 05 | 導覽 | **Breadcrumb** | `.breadcrumb`, `.breadcrumb-item` | 遊戲大廳分類層級指示（或子頁導覽路徑） |
| 06 | 導覽 | **Navs & Tabs / Pills** | `.nav-pills`, `.nav-tabs`, `data-bs-toggle="pill"` | 遊戲大廳分類切換、登入/註冊表單切換 |
| 07 | 導覽 | **Pagination** | `.pagination`, `.page-item`, `.page-link` | 遊戲大廳分頁切換控制 |
| 08 | 內容呈現 | **Carousel** | `.carousel`, `.carousel-fade`, `.carousel-indicators` | 首頁 3 頁全寬主視覺輪播（迎新 / 真人 / 彩金） |
| 09 | 內容呈現 | **Cards** | `.card`, `.card-img-top`, `.card-body`, `.card-footer` | 遊戲卡片、優惠活動卡片、VIP 等級卡片 |
| 10 | 內容呈現 | **Badges** | `.badge`, `.rounded-pill`, `.text-bg-*` | 遊戲狀態標記（`HOT`、`NEW`、`LIVE`、`JACKPOT`）、倍率標記 |
| 11 | 內容呈現 | **Ratio** | `.ratio`, `.ratio-16x9`, `.ratio-4x3` | 統一遊戲縮圖寬高比例，確保卡片高度整齊 |
| 12 | 內容呈現 | **Tables** | `.table-responsive`, `.table-dark`, `.table-hover` | 即時大獎中獎紀錄與高倍率排行榜 |
| 13 | 內容呈現 | **Accordion** | `.accordion`, `.accordion-item`, `.accordion-collapse` | 常見問題 FAQ 摺疊清單 |
| 14 | 互動覆蓋 | **Modal** | `.modal`, `.modal-dialog-centered`, `data-bs-toggle="modal"` | 登入/註冊視窗、迷你遊戲試玩視窗、優惠詳情視窗 |
| 15 | 互動覆蓋 | **Offcanvas** | `.offcanvas`, `.offcanvas-end`, `data-bs-toggle="offcanvas"` | 右側滑出「我的虛擬錢包與投注紀錄」面板 |
| 16 | 回饋提示 | **Alerts** | `.alert`, `.alert-dismissible`, `.btn-close` | 頂部可關閉的 18+ 與前端教學展示聲明列 |
| 17 | 回饋提示 | **Toasts** | `.toast-container`, `.toast`, `bootstrap.Toast` | 領取籌碼、試玩中獎、複製優惠碼、登入成功通知 |
| 18 | 回饋提示 | **Progress Bars** | `.progress`, `.progress-bar-striped`, `.progress-bar-animated` | VIP 會員升級經驗條、彩金池累積進度條 |
| 19 | 回饋提示 | **Tooltips & Popovers** | `data-bs-toggle="tooltip"`, `data-bs-toggle="popover"` | 遊戲 RTP（返還率）說明提示、VIP 權益詳細氣泡 |
| 20 | 表單與狀態 | **Forms, Floating Labels, Input Group & Spinners** | `.form-floating`, `.input-group`, `.was-validated`, `.spinner-border` | 登入註冊表單驗證、遊戲搜尋列、試玩開獎載入動畫 |

---

## 元件互動關聯說明

- **表單驗證 + Toast**：登入/註冊 Modal 使用 Bootstrap 5 Constraint Validation，驗證通過後關閉 Modal 並顯示 Toast。
- **Cards + Modal + Offcanvas + Progress Bar**：從遊戲 Card 點擊「試玩」開啟遊戲 Modal，下注後即時更新 Navbar 餘額、Offcanvas 錢包紀錄與 VIP 區塊的 Progress Bar。
- **Nav Pills + Input Group + Pagination**：三者連動控制遊戲大廳顯示的遊戲卡片清單。
