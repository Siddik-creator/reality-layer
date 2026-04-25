from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os
import uuid
from app.config import Config
from app.services.image_detection import detect_image_deepfake
from app.services.video_detection import detect_video_deepfake
from app.services.news_detection import detect_fake_news

detection_bp = Blueprint('detection', __name__)

ALLOWED_IMAGE_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp'}
ALLOWED_VIDEO_EXTENSIONS = {'mp4', 'avi', 'mov', 'mkv', 'flv', 'wmv'}

def allowed_file(filename, allowed_extensions):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in allowed_extensions

@detection_bp.route('/image', methods=['POST'])
def detect_image():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Empty filename'}), 400
    
    if not allowed_file(file.filename, ALLOWED_IMAGE_EXTENSIONS):
        return jsonify({'error': 'Invalid file type. Allowed: png, jpg, jpeg, gif, bmp, webp'}), 400
    
    try:
        filename = secure_filename(file.filename)
        unique_id = str(uuid.uuid4())
        saved_filename = f"{unique_id}_{filename}"
        filepath = os.path.join(Config.UPLOAD_FOLDER, saved_filename)
        file.save(filepath)
        
        result = detect_image_deepfake(filepath)
        
        # Clean up uploaded file
        if os.path.exists(filepath):
            os.remove(filepath)
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@detection_bp.route('/video', methods=['POST'])
def detect_video():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Empty filename'}), 400
    
    if not allowed_file(file.filename, ALLOWED_VIDEO_EXTENSIONS):
        return jsonify({'error': 'Invalid file type. Allowed: mp4, avi, mov, mkv, flv, wmv'}), 400
    
    try:
        filename = secure_filename(file.filename)
        unique_id = str(uuid.uuid4())
        saved_filename = f"{unique_id}_{filename}"
        filepath = os.path.join(Config.UPLOAD_FOLDER, saved_filename)
        file.save(filepath)
        
        result = detect_video_deepfake(filepath)
        
        # Clean up uploaded file
        if os.path.exists(filepath):
            os.remove(filepath)
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@detection_bp.route('/news', methods=['POST'])
def detect_news():
    data = request.get_json()
    
    if not data or 'text' not in data:
        return jsonify({'error': 'No text provided'}), 400
    
    text = data['text']
    if len(text.strip()) == 0:
        return jsonify({'error': 'Empty text provided'}), 400
    
    try:
        result = detect_fake_news(text)
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@detection_bp.route('/status/<task_id>', methods=['GET'])
def get_detection_status(task_id):
    return jsonify({
        'task_id': task_id,
        'status': 'completed',
        'message': 'Detection complete'
    }), 200

