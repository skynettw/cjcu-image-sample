# Flask + Google Vision API 影像辨識教學網站

這是一個使用 Flask 框架結合 Google Cloud Vision API 的影像辨識教學專案，提供簡單易用的 Web 介面讓使用者體驗 AI 影像辨識功能。

## 📋 專案特色

- ✅ 支援圖片上傳或 URL 輸入
- ✅ 三種辨識模式：標籤辨識、文字辨識(OCR)、物件偵測
- ✅ 使用者自行提供 API Key，安全不儲存
- ✅ 美觀的 Bootstrap 5 介面
- ✅ 即時顯示辨識結果與信心水準
- ✅ 完整的錯誤處理機制

## 🛠️ 技術架構

| 模組 | 技術 |
|------|------|
| 前端 | HTML5 + Bootstrap 5 + JavaScript |
| 後端 | Python 3 + Flask |
| 外部服務 | Google Cloud Vision API |

## 📁 專案結構

```
google-image/
├── app.py                  # Flask 主程式
├── requirements.txt        # Python 套件依賴
├── README.md              # 專案說明文件
├── templates/             # HTML 模板
│   ├── index.html        # 首頁（上傳介面）
│   ├── result.html       # 結果顯示頁
│   └── error.html        # 錯誤頁面
└── static/               # 靜態資源
    ├── css/
    │   └── style.css     # 自訂樣式
    ├── js/
    │   └── main.js       # 前端 JavaScript
    └── uploads/          # 上傳圖片暫存目錄
```

## 🚀 快速開始

### 1. 環境需求

- Python 3.10 或以上版本
- pip 套件管理工具

### 2. 安裝步驟

```bash
# 1. 克隆或下載專案
cd google-image

# 2. 安裝 Python 套件
pip install -r requirements.txt

# 3. 執行 Flask 應用程式
python app.py
```

### 3. 開啟瀏覽器

訪問 `http://localhost:5000` 即可使用

## 🔑 取得 Google Vision API Key

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 建立新專案或選擇現有專案
3. 啟用 Cloud Vision API
4. 建立 API 金鑰（憑證）
5. 複製 API Key 並在網站中使用

詳細步驟請參考：[Google Vision API 設定指南](https://cloud.google.com/vision/docs/setup)

## 📖 使用說明

### 基本操作流程

1. **輸入 API Key**
   - 在首頁輸入您的 Google Vision API Key
   - API Key 僅用於本次請求，不會被儲存

2. **選擇圖片來源**
   - **上傳檔案**：從本機選擇圖片（支援 JPG、PNG、GIF、BMP、WEBP）
   - **圖片網址**：輸入網路上的圖片 URL

3. **選擇辨識類型**
   - **標籤辨識**：辨識圖片中的物件、場景、活動等
   - **文字辨識 (OCR)**：辨識圖片中的文字內容
   - **物件偵測**：偵測並定位圖片中的物件

4. **查看結果**
   - 系統會顯示辨識結果與信心水準
   - 可查看原始 JSON 回應資料

### 支援的圖片格式

- JPEG / JPG
- PNG
- GIF
- BMP
- WEBP

### 檔案大小限制

- 最大 5MB

## 🎯 功能說明

### 1. 標籤辨識 (Label Detection)

辨識圖片中的物件、場景、活動等，並提供信心水準評分。

**適用場景**：
- 圖片分類
- 內容標記
- 場景識別

### 2. 文字辨識 (Text Detection / OCR)

辨識圖片中的文字內容，支援多種語言。

**適用場景**：
- 文件數位化
- 招牌辨識
- 手寫文字識別

### 3. 物件偵測 (Object Localization)

偵測並定位圖片中的物件位置。

**適用場景**：
- 物件計數
- 位置標記
- 場景分析

## ⚙️ 設定說明

### 修改伺服器設定

編輯 `app.py` 檔案：

```python
# 修改 Secret Key（生產環境必須更改）
app.secret_key = 'your-secret-key-change-this-in-production'

# 修改檔案大小限制（預設 5MB）
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024

# 修改伺服器埠號（預設 5000）
app.run(debug=True, host='0.0.0.0', port=5000)
```

### 生產環境部署

生產環境建議使用 Gunicorn 或 uWSGI：

```bash
# 安裝 Gunicorn
pip install gunicorn

# 執行應用程式
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 🔒 安全性說明

- ✅ API Key 由使用者自行提供，不儲存在伺服器
- ✅ 檔案上傳有大小與格式限制
- ✅ 使用 Werkzeug 的 secure_filename 處理檔名
- ✅ 完整的錯誤處理與驗證機制

**注意事項**：
- 請勿將 API Key 硬編碼在程式中
- 生產環境請更改 Flask Secret Key
- 建議設定 HTTPS 加密連線
- 定期清理上傳資料夾

## 🐛 常見問題

### Q1: API Key 無效或權限不足？

**解決方式**：
- 確認 API Key 是否正確
- 檢查是否已啟用 Cloud Vision API
- 確認 API Key 的使用限制與配額

### Q2: 圖片上傳失敗？

**解決方式**：
- 檢查圖片格式是否支援
- 確認檔案大小不超過 5MB
- 確認網路連線正常

### Q3: 無法辨識圖片中的文字？

**解決方式**：
- 確保圖片清晰度足夠
- 文字大小適中
- 選擇「文字辨識」模式

### Q4: 結果顯示為空？

**解決方式**：
- 檢查圖片內容是否符合辨識類型
- 嘗試使用其他辨識模式
- 查看原始 JSON 回應確認 API 狀態

## 📚 學習重點

本專案適合學習以下技術：

1. **Flask Web 開發**
   - 路由設定
   - 表單處理
   - Session 管理
   - 檔案上傳

2. **第三方 API 整合**
   - RESTful API 呼叫
   - JSON 資料處理
   - 錯誤處理

3. **前端技術**
   - Bootstrap 5 框架
   - JavaScript 表單驗證
   - AJAX 非同步請求
   - 動態內容更新

4. **安全性實務**
   - API Key 管理
   - 檔案上傳安全
   - 輸入驗證

## 📄 授權

本專案為教學用途，可自由使用與修改。

## 🤝 貢獻

歡迎提出問題或改進建議！

## 📞 聯絡資訊

如有任何問題，歡迎透過以下方式聯絡：

- 建立 Issue
- 提交 Pull Request

---

**注意**：使用 Google Vision API 可能會產生費用，請參考 [Google Cloud 定價說明](https://cloud.google.com/vision/pricing)。

**教學專案** - Flask + Google Vision API © 2024

