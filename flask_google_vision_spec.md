# Flask + Google Vision API 影像辨識教學網站規格書

## 一、專案概述
本網站提供一個簡單的 Web 介面，讓使用者可以：
1. 上傳圖片或輸入圖片 URL。
2. 輸入自己的 Google Vision API 金鑰。
3. 後端使用 Flask 呼叫 Google Vision API 進行影像辨識。
4. 將結果顯示在網頁上。

---

## 二、系統架構

| 模組 | 技術 | 說明 |
|------|------|------|
| 前端 | HTML5 + Bootstrap 5 + JavaScript | 上傳介面與結果顯示 |
| 後端 | Python 3 + Flask | 接收圖片、呼叫 API、回傳結果 |
| 外部服務 | Google Cloud Vision API | 影像標籤、OCR、物件偵測 |
| 部署環境 | Ubuntu 22 / Windows 11 / macOS | 教學用部署 |

---

## 三、主要功能模組

### 1️⃣ 首頁 `/`
- 圖片上傳或輸入網址
- API Key 輸入欄
- 辨識類型選擇（標籤 / 文字 / 物件）
- 提交按鈕

### 2️⃣ 後端 `/analyze`
- 方法：POST
- 接收使用者資料（API Key + 圖片）
- 呼叫 Google Vision API
- 回傳結果 JSON

### 3️⃣ 結果頁 `/result`
- 顯示辨識結果與圖片
- 標籤結果：顯示描述與信心水準
- 文字結果：顯示 OCR 內容

---

## 四、資料流

```
使用者上傳圖片 + API Key
        ↓
Flask 後端接收
        ↓
requests 呼叫 Vision API
        ↓
Google 回傳 JSON 結果
        ↓
Flask 處理後回傳前端顯示
```

---

## 五、檔案結構

```
vision_tutorial/
├─ app.py
├─ templates/
│   ├─ index.html
│   ├─ result.html
│   └─ error.html
├─ static/
│   ├─ css/
│   ├─ js/
│   └─ uploads/
├─ requirements.txt
└─ README.md
```

---

## 六、開發重點

| 項目 | 技術要點 |
|------|-----------|
| API 安全 | 使用者自填 API Key，不儲存伺服器端 |
| 上傳限制 | 圖片 ≤ 5MB |
| JSON 處理 | 只解析必要欄位 |
| 視覺化 | 清晰顯示辨識內容與信心水準 |
| 錯誤處理 | 顯示 API Key 錯誤、網路錯誤等 |

---

## 七、教學應用重點
- 示範 API 驗證與呼叫流程。
- 展示 POST JSON 給第三方服務的實務。
- 教學 Base64 編碼與傳輸。
- 演示安全使用外部 API Key 的方法。

---

## 八、開發環境

| 項目 | 版本 |
|------|------|
| Python | 3.10+ |
| Flask | 2.0+ |
| requests | 最新版 |
| Bootstrap | 5.3+ |

---

## 九、成果示意

```
[AI 影像辨識教學平台]
圖片上傳：[選擇檔案] 或 [圖片網址]
Google API Key：[輸入欄位]
辨識類型：[標籤] [文字] [物件]
[送出辨識]

→ 顯示結果：圖片 + 標籤 + OCR 文字
```
