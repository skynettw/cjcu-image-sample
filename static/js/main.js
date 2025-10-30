// 圖片來源切換
document.addEventListener('DOMContentLoaded', function() {
    const sourceFile = document.getElementById('source_file');
    const sourceUrl = document.getElementById('source_url');
    const fileUploadSection = document.getElementById('file_upload_section');
    const urlInputSection = document.getElementById('url_input_section');
    const imageFile = document.getElementById('image_file');
    const imageUrl = document.getElementById('image_url');

    // 切換圖片來源
    function toggleImageSource() {
        if (sourceFile.checked) {
            fileUploadSection.style.display = 'block';
            urlInputSection.style.display = 'none';
            imageUrl.value = '';
            imageUrl.removeAttribute('required');
            imageFile.setAttribute('required', 'required');
        } else {
            fileUploadSection.style.display = 'none';
            urlInputSection.style.display = 'block';
            imageFile.value = '';
            imageFile.removeAttribute('required');
            imageUrl.setAttribute('required', 'required');
        }
    }

    sourceFile.addEventListener('change', toggleImageSource);
    sourceUrl.addEventListener('change', toggleImageSource);

    // 初始化
    toggleImageSource();
});

// 表單提交處理
document.getElementById('uploadForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const loadingDiv = document.getElementById('loadingDiv');
    const errorDiv = document.getElementById('errorDiv');
    const errorMessage = document.getElementById('errorMessage');

    // 隱藏錯誤訊息
    errorDiv.style.display = 'none';

    // 驗證表單
    const apiKey = document.getElementById('api_key').value.trim();
    if (!apiKey) {
        showError('請輸入 Google Vision API Key');
        return;
    }

    const sourceFile = document.getElementById('source_file');
    const imageFile = document.getElementById('image_file');
    const imageUrl = document.getElementById('image_url');

    if (sourceFile.checked && !imageFile.files.length) {
        showError('請選擇要上傳的圖片');
        return;
    }

    if (!sourceFile.checked && !imageUrl.value.trim()) {
        showError('請輸入圖片網址');
        return;
    }

    // 檢查檔案大小
    if (sourceFile.checked && imageFile.files.length > 0) {
        const file = imageFile.files[0];
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            showError('圖片檔案大小不能超過 5MB');
            return;
        }

        // 檢查檔案類型
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            showError('不支援的圖片格式，請使用 JPG、PNG、GIF、BMP 或 WEBP');
            return;
        }
    }

    // 顯示載入中
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>處理中...';
    loadingDiv.style.display = 'block';

    try {
        // 準備表單資料
        const formData = new FormData(this);

        // 發送請求
        const response = await fetch('/analyze', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (response.ok && result.success) {
            // 成功，跳轉到結果頁
            window.location.href = result.redirect;
        } else {
            // 顯示錯誤訊息
            showError(result.error || '發生未知錯誤');
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-search"></i> 開始辨識';
            loadingDiv.style.display = 'none';
        }
    } catch (error) {
        showError('網路錯誤：' + error.message);
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="bi bi-search"></i> 開始辨識';
        loadingDiv.style.display = 'none';
    }
});

// 顯示錯誤訊息
function showError(message) {
    const errorDiv = document.getElementById('errorDiv');
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorDiv.style.display = 'block';
    
    // 滾動到錯誤訊息
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// 檔案選擇時顯示檔名
document.getElementById('image_file').addEventListener('change', function(e) {
    if (this.files.length > 0) {
        const fileName = this.files[0].name;
        const fileSize = (this.files[0].size / 1024 / 1024).toFixed(2);
        console.log(`已選擇檔案: ${fileName} (${fileSize} MB)`);
    }
});

// URL 輸入驗證
document.getElementById('image_url').addEventListener('blur', function() {
    const url = this.value.trim();
    if (url && !isValidUrl(url)) {
        showError('請輸入有效的圖片網址');
        this.focus();
    }
});

// 驗證 URL 格式
function isValidUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
}

// API Key 輸入提示
document.getElementById('api_key').addEventListener('focus', function() {
    this.select();
});

// 辨識類型選擇提示
document.querySelectorAll('input[name="detection_type"]').forEach(radio => {
    radio.addEventListener('change', function() {
        console.log('已選擇辨識類型:', this.value);
    });
});

// 防止重複提交
let isSubmitting = false;
document.getElementById('uploadForm').addEventListener('submit', function(e) {
    if (isSubmitting) {
        e.preventDefault();
        return false;
    }
    isSubmitting = true;
    
    // 5秒後重置
    setTimeout(() => {
        isSubmitting = false;
    }, 5000);
});

// 鍵盤快捷鍵
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter 提交表單
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        document.getElementById('uploadForm').dispatchEvent(new Event('submit'));
    }
});

// 拖放上傳功能
const fileInput = document.getElementById('image_file');
const uploadForm = document.getElementById('uploadForm');

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    uploadForm.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    uploadForm.addEventListener(eventName, highlight, false);
});

['dragleave', 'drop'].forEach(eventName => {
    uploadForm.addEventListener(eventName, unhighlight, false);
});

function highlight(e) {
    uploadForm.classList.add('border-primary');
}

function unhighlight(e) {
    uploadForm.classList.remove('border-primary');
}

uploadForm.addEventListener('drop', handleDrop, false);

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;

    if (files.length > 0) {
        // 切換到檔案上傳模式
        document.getElementById('source_file').checked = true;
        document.getElementById('source_file').dispatchEvent(new Event('change'));
        
        // 設定檔案
        fileInput.files = files;
        
        console.log('已拖放檔案:', files[0].name);
    }
}

// 頁面載入完成提示
console.log('AI 影像辨識教學平台已載入');
console.log('支援的功能：標籤辨識、文字辨識(OCR)、物件偵測');

