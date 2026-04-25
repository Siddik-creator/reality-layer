from flask import Flask
from flask_cors import CORS
from app.config import Config

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Enable CORS for all routes
    CORS(app, resources={
        r"/api/*": {
            "origins": ["http://localhost:5173", "http://localhost:3000"],
            "methods": ["GET", "POST", "OPTIONS"],
            "allow_headers": ["Content-Type"]
        }
    })
    
    # Register blueprints
    from app.routes.health import health_bp
    from app.routes.detection import detection_bp
    
    app.register_blueprint(health_bp, url_prefix='/api/health')
    app.register_blueprint(detection_bp, url_prefix='/api/detect')
    
    return app

