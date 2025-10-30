@echo off
echo ========================================
echo Flask + Google Vision API 影像辨識平台
echo ========================================
echo.

REM 檢查 Python 是否安裝
python --version >nul 2>&1
if errorlevel 1 (
    echo [錯誤] 找不到 Python，請先安裝 Python 3.10 或以上版本
    pause
    exit /b 1
)

echo [1/3] 檢查並安裝相依套件...
pip install -r requirements.txt

if errorlevel 1 (
    echo [錯誤] 套件安裝失敗
    pause
    exit /b 1
)

echo.
echo [2/3] 啟動 Flask 伺服器...
echo.
echo ========================================
echo 伺服器將在 http://localhost:5000 啟動
echo 按 Ctrl+C 可停止伺服器
echo ========================================
echo.

REM 啟動 Flask 應用程式
python app.py

pause

