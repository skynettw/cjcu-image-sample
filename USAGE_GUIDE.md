# 使用指南 - Flask + Google Vision API 影像辨識平台

## 📖 目錄

1. [快速開始](#快速開始)
2. [取得 API Key](#取得-api-key)
3. [功能說明](#功能說明)
4. [範例操作](#範例操作)
5. [常見問題](#常見問題)
6. [進階設定](#進階設定)

---

## 🚀 快速開始

### Windows 使用者

1. 雙擊執行 `start.bat`
2. 等待套件安裝完成
3. 瀏覽器會自動開啟 `http://localhost:5000`

### Linux / macOS 使用者

```bash
# 給予執行權限
chmod +x start.sh

# 執行啟動腳本
./start.sh
```

### 手動啟動

```bash
# 1. 安裝相依套件
pip install -r requirements.txt

# 2. 啟動應用程式
python app.py

# 3. 開啟瀏覽器訪問
# http://localhost:5000
```

---

## 🔑 取得 API Key

### 步驟 1: 建立 Google Cloud 專案

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 點擊「選取專案」→「新增專案」
3. 輸入專案名稱（例如：vision-api-test）
4. 點擊「建立」

### 步驟 2: 啟用 Vision API

1. 在專案中，前往「API 和服務」→「程式庫」
2. 搜尋「Cloud Vision API」
3. 點擊「啟用」

### 步驟 3: 建立 API 金鑰

1. 前往「API 和服務」→「憑證」
2. 點擊「建立憑證」→「API 金鑰」
3. 複製產生的 API Key
4. （建議）點擊「限制金鑰」設定使用限制

### 步驟 4: 設定 API 金鑰限制（建議）

為了安全性，建議限制 API Key 的使用範圍：

1. **應用程式限制**：選擇「HTTP 參照網址」
2. **API 限制**：選擇「限制金鑰」→ 勾選「Cloud Vision API」
3. 儲存設定

### 免費額度

Google Vision API 提供免費額度：
- 每月前 1,000 次請求免費
- 超過後依使用量計費

詳細定價：[Google Vision API Pricing](https://cloud.google.com/vision/pricing)

---

## 🎯 功能說明

### 1️⃣ 標籤辨識 (Label Detection)

**功能**：辨識圖片中的物件、場景、活動等

**適用場景**：
- 照片分類與整理
- 商品圖片標記
- 場景識別
- 內容審核

**範例結果**：
```
物件: 貓 (信心度: 98.5%)
場景: 室內 (信心度: 92.3%)
活動: 休息 (信心度: 87.6%)
```

### 2️⃣ 文字辨識 (Text Detection / OCR)

**功能**：辨識圖片中的文字內容

**適用場景**：
- 文件數位化
- 名片資訊擷取
- 招牌文字辨識
- 手寫文字識別

**支援語言**：
- 繁體中文
- 簡體中文
- 英文
- 日文
- 韓文
- 等 50+ 種語言

**範例結果**：
```
完整文字：
歡迎使用 AI 影像辨識
Welcome to AI Image Recognition

文字區塊：
- 區塊 1: 歡迎使用
- 區塊 2: AI 影像辨識
- 區塊 3: Welcome to AI Image Recognition
```

### 3️⃣ 物件偵測 (Object Localization)

**功能**：偵測並定位圖片中的物件

**適用場景**：
- 物件計數
- 位置標記
- 場景分析
- 自動標註

**範例結果**：
```
物件 1: 人 (信心度: 95.2%) - 位置已標記
物件 2: 汽車 (信心度: 89.7%) - 位置已標記
物件 3: 建築物 (信心度: 93.4%) - 位置已標記
```

---

## 📝 範例操作

### 範例 1: 辨識風景照片

1. **準備圖片**：選擇一張風景照片
2. **輸入 API Key**：貼上您的 Google Vision API Key
3. **選擇辨識類型**：標籤辨識
4. **上傳圖片**：選擇檔案或輸入 URL
5. **查看結果**：
   - 天空 (95%)
   - 山 (92%)
   - 樹木 (88%)
   - 自然 (85%)

### 範例 2: 辨識名片文字

1. **準備圖片**：拍攝或掃描名片
2. **輸入 API Key**
3. **選擇辨識類型**：文字辨識 (OCR)
4. **上傳圖片**
5. **查看結果**：完整的名片文字內容

### 範例 3: 偵測照片中的物件

1. **準備圖片**：選擇包含多個物件的照片
2. **輸入 API Key**
3. **選擇辨識類型**：物件偵測
4. **上傳圖片**
5. **查看結果**：列出所有偵測到的物件及位置

---

## ❓ 常見問題

### Q1: 為什麼需要自己提供 API Key？

**答**：為了安全性和成本控制，本平台不儲存或提供 API Key。每位使用者使用自己的 API Key，可以：
- 控制自己的使用量和費用
- 避免 API Key 被濫用
- 符合 Google 的使用條款

### Q2: API Key 會被儲存嗎？

**答**：不會。API Key 僅在當次請求時使用，不會儲存在伺服器或資料庫中。

### Q3: 支援哪些圖片格式？

**答**：支援以下格式：
- JPEG / JPG
- PNG
- GIF
- BMP
- WEBP

### Q4: 圖片大小有限制嗎？

**答**：是的，單一圖片最大 5MB。如果圖片過大，請先壓縮後再上傳。

### Q5: 為什麼辨識結果是空的？

**答**：可能的原因：
- 圖片內容不符合選擇的辨識類型
- 圖片品質不佳
- 圖片過於模糊

**解決方式**：
- 嘗試其他辨識類型
- 使用更清晰的圖片
- 確認圖片內容

### Q6: API 呼叫失敗怎麼辦？

**答**：檢查以下項目：
1. API Key 是否正確
2. 是否已啟用 Cloud Vision API
3. 是否超過免費額度
4. 網路連線是否正常

### Q7: 可以辨識中文嗎？

**答**：可以！文字辨識 (OCR) 支援繁體中文、簡體中文等 50+ 種語言。

### Q8: 辨識速度很慢？

**答**：辨識速度取決於：
- 圖片大小
- 網路速度
- Google API 伺服器回應時間

**建議**：
- 壓縮圖片大小
- 確保網路連線穩定

---

## ⚙️ 進階設定

### 修改伺服器埠號

編輯 `app.py`，找到最後一行：

```python
app.run(debug=True, host='0.0.0.0', port=5000)
```

將 `port=5000` 改為其他埠號，例如 `port=8080`

### 修改檔案大小限制

編輯 `app.py`，找到：

```python
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5MB
```

修改數值，例如改為 10MB：

```python
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024  # 10MB
```

### 更改 Secret Key（重要！）

生產環境必須更改 Secret Key：

```python
# 使用隨機字串
import secrets
app.secret_key = secrets.token_hex(32)
```

或手動設定：

```python
app.secret_key = 'your-very-long-and-random-secret-key-here'
```

### 啟用 HTTPS

生產環境建議使用 HTTPS：

1. 取得 SSL 憑證
2. 使用 Nginx 或 Apache 作為反向代理
3. 設定 SSL/TLS

### 使用環境變數

建立 `.env` 檔案：

```
FLASK_SECRET_KEY=your-secret-key
MAX_FILE_SIZE=5242880
PORT=5000
```

修改 `app.py` 讀取環境變數：

```python
import os
from dotenv import load_dotenv

load_dotenv()

app.secret_key = os.getenv('FLASK_SECRET_KEY')
app.config['MAX_CONTENT_LENGTH'] = int(os.getenv('MAX_FILE_SIZE'))
```

---

## 🔒 安全性建議

1. **不要公開分享 API Key**
2. **設定 API Key 使用限制**
3. **定期檢查 API 使用量**
4. **生產環境使用 HTTPS**
5. **定期更新套件版本**
6. **設定防火牆規則**
7. **定期清理上傳檔案**

---

## 📞 技術支援

如遇到問題，請：

1. 查看本使用指南
2. 閱讀 README.md
3. 查看 Google Vision API 官方文件
4. 建立 Issue 回報問題

---

## 📚 相關資源

- [Google Vision API 官方文件](https://cloud.google.com/vision/docs)
- [Flask 官方文件](https://flask.palletsprojects.com/)
- [Bootstrap 5 文件](https://getbootstrap.com/docs/5.3/)
- [Google Cloud Console](https://console.cloud.google.com/)

---

**祝您使用愉快！** 🎉

