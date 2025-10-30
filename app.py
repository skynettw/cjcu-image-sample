from flask import Flask, render_template, request, jsonify, redirect, url_for, session
import requests
import base64
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-this-in-production'
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5MB max file size
app.config['UPLOAD_FOLDER'] = 'static/uploads'

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp'}

def allowed_file(filename):
    """檢查檔案副檔名是否允許"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def encode_image_to_base64(image_path):
    """將圖片編碼為 base64"""
    with open(image_path, 'rb') as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

def get_image_from_url(image_url):
    """從 URL 下載圖片並轉換為 base64"""
    try:
        response = requests.get(image_url, timeout=10)
        response.raise_for_status()
        return base64.b64encode(response.content).decode('utf-8')
    except Exception as e:
        raise Exception(f"無法從 URL 下載圖片: {str(e)}")

def call_vision_api(api_key, image_base64, detection_type):
    """呼叫 Google Vision API"""
    url = f"https://vision.googleapis.com/v1/images:annotate?key={api_key}"
    
    # 根據辨識類型設定 features
    feature_map = {
        'labels': 'LABEL_DETECTION',
        'text': 'TEXT_DETECTION',
        'objects': 'OBJECT_LOCALIZATION'
    }
    
    feature_type = feature_map.get(detection_type, 'LABEL_DETECTION')
    
    payload = {
        "requests": [
            {
                "image": {
                    "content": image_base64
                },
                "features": [
                    {
                        "type": feature_type,
                        "maxResults": 10
                    }
                ]
            }
        ]
    }
    
    try:
        response = requests.post(url, json=payload, timeout=30)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.HTTPError as e:
        if response.status_code == 400:
            raise Exception("API Key 無效或請求格式錯誤")
        elif response.status_code == 403:
            raise Exception("API Key 權限不足或已超過配額")
        else:
            raise Exception(f"API 呼叫失敗: {str(e)}")
    except Exception as e:
        raise Exception(f"網路錯誤: {str(e)}")

@app.route('/')
def index():
    """首頁"""
    return render_template('index.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    """處理圖片分析請求"""
    try:
        # 取得 API Key
        api_key = request.form.get('api_key', '').strip()
        if not api_key:
            return jsonify({'error': '請輸入 Google Vision API Key'}), 400
        
        # 取得辨識類型
        detection_type = request.form.get('detection_type', 'labels')
        
        # 處理圖片來源
        image_base64 = None
        image_url_for_display = None
        
        # 檢查是否有上傳檔案
        if 'image_file' in request.files and request.files['image_file'].filename:
            file = request.files['image_file']
            if file and allowed_file(file.filename):
                filename = secure_filename(file.filename)
                filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                file.save(filepath)
                image_base64 = encode_image_to_base64(filepath)
                image_url_for_display = url_for('static', filename=f'uploads/{filename}')
            else:
                return jsonify({'error': '不支援的檔案格式'}), 400
        
        # 檢查是否有圖片 URL
        elif request.form.get('image_url', '').strip():
            image_url = request.form.get('image_url').strip()
            image_base64 = get_image_from_url(image_url)
            image_url_for_display = image_url
        
        else:
            return jsonify({'error': '請上傳圖片或輸入圖片 URL'}), 400
        
        # 呼叫 Vision API
        result = call_vision_api(api_key, image_base64, detection_type)
        
        # 儲存結果到 session
        session['result'] = result
        session['image_url'] = image_url_for_display
        session['detection_type'] = detection_type
        
        return jsonify({'success': True, 'redirect': url_for('result')})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/result')
def result():
    """顯示辨識結果"""
    result_data = session.get('result')
    image_url = session.get('image_url')
    detection_type = session.get('detection_type', 'labels')
    
    if not result_data:
        return redirect(url_for('index'))
    
    return render_template('result.html', 
                         result=result_data, 
                         image_url=image_url,
                         detection_type=detection_type)

@app.route('/error')
def error():
    """錯誤頁面"""
    error_message = session.get('error_message', '發生未知錯誤')
    return render_template('error.html', error=error_message)

@app.errorhandler(413)
def too_large(e):
    """檔案過大錯誤處理"""
    return jsonify({'error': '檔案大小超過 5MB 限制'}), 413

if __name__ == '__main__':
    # 確保上傳資料夾存在
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    app.run(debug=True, host='0.0.0.0', port=5000)

