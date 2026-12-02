# 中南部門市營運管理

用 LINE 登入的網頁系統，取代原本的「南區門市營運目標_新版管理表」與「中南部門市獎金自動計算」兩份試算表：
每月只要匯入 2B個人績效統計等報表，就會自動算出各店日均毛利、達標檻數、KPI 加減、個人跨店毛利與業績獎金，並產生可以直接傳給門市的獎金報表圖片。

- 網站：Next.js（部署在 Vercel，免費方案即可）
- 資料庫：Supabase（PostgreSQL，免費方案即可）
- 登入：LINE Login

---

## 一、第一次上線（約 30 分鐘，只需要做一次）

準備：一個 GitHub 帳號（放程式碼，**請建立 Private 私人儲存庫**，因為種子資料含員工姓名與目標）、一個 LINE 帳號。

### 1. 建立資料庫（Supabase）

1. 到 <https://supabase.com> 註冊並按 **New project**。
   - Region 選 **Northeast Asia (Tokyo)** 或 **Southeast Asia (Singapore)**（離台灣近，速度快）。
   - Database Password 請記下來，等一下會用到。
2. 專案建好後，左側選 **SQL Editor** → **New query**：
   - 把 `supabase/schema.sql` 整份內容貼上，按 **Run**。
   - 再開一個 New query，把 `supabase/seed.sql` 整份內容貼上，按 **Run**（轉入 6～10 月歷史資料、11 月目標與名冊）。
3. 右上角按 **Connect** → 選 **Transaction pooler**，複製連線字串，把 `[YOUR-PASSWORD]` 換成你的資料庫密碼。這就是 `DATABASE_URL`。

### 2. 建立 LINE Login

1. 到 <https://developers.line.biz/console/> 用你的 LINE 登入。
2. 建立一個 **Provider**（例如「富康活力藥局」），再在裡面 **Create a new channel** → 選 **LINE Login**。
   - App types 勾 **Web app**。
3. 建好後在 **Basic settings** 找到 **Channel ID** 和 **Channel secret**，記下來。
4. **LINE Login** 分頁 → **Callback URL** 先空著，等第 3 步拿到網址再回來填。
5. 最上方 channel 狀態從 **Developing** 改成 **Published**，否則只有你自己能登入。

### 3. 部署網站（Vercel）

1. 把這個資料夾的程式推到你的 GitHub 私人儲存庫。
2. 到 <https://vercel.com> 用 GitHub 登入 → **Add New → Project** → 選這個儲存庫 → **Import**。
3. 在 **Environment Variables** 加入下面 5 個設定（說明見 `.env.example`）：

   | 名稱 | 值 |
   |---|---|
   | `DATABASE_URL` | 第 1 步複製的 Supabase 連線字串 |
   | `LINE_CHANNEL_ID` | 第 2 步的 Channel ID |
   | `LINE_CHANNEL_SECRET` | 第 2 步的 Channel secret |
   | `APP_URL` | 先填 `https://專案名稱.vercel.app`（部署後若網址不同再改） |
   | `SESSION_SECRET` | 40 個以上的隨機英數字（可用密碼產生器） |

4. 按 **Deploy**。完成後記下網址，例如 `https://store-kpi.vercel.app`。
5. 回 LINE Developers，把 **Callback URL** 設成：`https://你的網址/api/auth/line/callback`。
6. 若實際網址和 `APP_URL` 不同，到 Vercel → Settings → Environment Variables 修改後，到 Deployments 按 **Redeploy**。

### 4. 開通帳號

1. **你第一個用 LINE 登入，會自動成為「管理者」。**
2. 其他主管登入後會看到「等待開通」，你到 **設定 → 帳號** 把他設成「主管」並按開通。
   - 主管：可以查看、匯入、填寫所有資料。
   - 管理者：另外可以修改設定（門市、KPI 項目、獎金項目、計算規則）與開通帳號。

> 手機可以在瀏覽器選「加到主畫面」，就會出現土撥鼠圖示，像 App 一樣打開。

---

## 二、每月操作

| 時間 | 要做的事 | 在哪裡 |
|---|---|---|
| 月初 | 確認本月目標：各店日均毛利目標、慢箋目標、各項 KPI 目標（自動沿用上月，只改有變的） | KPI 追蹤 → 本月目標 |
| 月初 | 確認名冊：調店、新人、離職、考核階數、個人毛利目標（自動沿用上月） | 人員名冊 |
| 10 日、20 日（可跳過） | 匯入 **2B個人績效統計**，截止日選當天，就能看月中進度 | 資料匯入 |
| 月底 | ① 匯入 **2B個人績效統計**、**2B營業收入統計**、**2B有加價購的銷售明細**（截止日選月底） | 資料匯入 |
| 月底 | ② 填 KPI 月底實績（加購率會自動算） | KPI 追蹤 → 月底實際 |
| 月底 | ③ 處理名冊提醒（同一人兩個員編、支援店毛利較高、新員編…） | 人員名冊 |
| 月底 | ④ 上傳經理給的「單品獎金匯入」檔、填團購獎金、滿額單品獎金 | 資料匯入／獎金 |
| 發放前 | ⑤ 確認「發放前檢查」全綠 → 下載門市報表圖片傳給各店、匯出 Excel | 獎金 |

匯入小技巧：
- 可以上傳 `.xlsx`、`.csv`，或在 Excel 全選複製後到「直接貼上」貼上（舊版 `.xls` 請用貼上）。
- 系統會先預覽，確認後才寫入；同月份、同截止日重新匯入會直接取代舊資料；匯錯可以在匯入紀錄按「刪除」。
- POS 上的店號 `0054B`、`0063C` 會自動對應到 `0054`、`0063`；門市改名不影響。

---

## 三、計算規則（可在「設定 → 計算規則」調整）

- **日均毛利**＝門市毛利（2B個人績效統計加總）÷ 計算天數（依截止日）
- **達標檻數**：日均毛利 ≥ 目標為一檻，每多 1,000 元升一檻，最高五檻；檻別獎金 3,000／5,000／7,000／8,000／10,000
- **KPI 加減**：Moraz、Kamedis、團購、Google 評論、社群人數、三重蛋白、糖尿病，每項達標 +5%、未達 −5%，沒有目標的不列入；小港、鳳杉不適用；2026 年 11 月起實施
- **KPI 後基數**＝檻別獎金 ×（1＋KPI 加減）
- **個人團體獎金**＝KPI 後基數 × 計獎率（個人跨店毛利 ÷ 個人目標，0～100%）× 考核比例（零階 0、一階 1/3、二階 2/3、三階全額）
- **歸屬**：一律以名冊上的「本店」領團體獎金；支援店毛利比本店高時會提醒，由你決定
- **其他獎金**（美妝／單品、團購、滿額單品）直接加總，不打折；PT、督導、支援人員都可以領
- **總來客數**用「2B營業收入統計」；**加購率**＝2B有加價購的銷售明細依「店號＋發票編號」去重後的張數 ÷ 總來客數
- **發放日**：次月 15 日

---

## 四、給開發者

```bash
npm install
cp .env.example .env.local   # 填入 DATABASE_URL 等；本機測試可加 DEV_LOGIN=1
npm run dev                  # http://localhost:3000
npm test                     # 計算規則與報表解析的單元測試
```

- `supabase/schema.sql`：資料表結構（可重複執行）
- `supabase/seed.sql`：歷史資料，由 `node scripts/build-seed-sql.mjs` 從 `seed/seed-data.json` 產生
- `src/lib/rules.ts`：所有計算規則（純函式，有單元測試）
- `src/lib/parsers.ts`：POS、來客數、加購、獎金檔的解析
- `src/lib/data.ts`：各頁共用的資料計算
