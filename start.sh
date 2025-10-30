#!/bin/bash

echo "========================================"
echo "Flask + Google Vision API 影像辨識平台"
echo "========================================"
echo ""

# 檢查 Python 是否安裝
if ! command -v python3 &> /dev/null; then
    echo "[錯誤] 找不到 Python3，請先安裝 Python 3.10 或以上版本"
    exit 1
fi

echo "[1/3] 檢查並安裝相依套件..."
pip3 install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "[錯誤] 套件安裝失敗"
    exit 1
fi

echo ""
echo "[2/3] 啟動 Flask 伺服器..."
echo ""
echo "========================================"
echo "伺服器將在 http://localhost:5000 啟動"
echo "按 Ctrl+C 可停止伺服器"
echo "========================================"
echo ""

# 啟動 Flask 應用程式
python3 app.py

