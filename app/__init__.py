from flask import Flask
from app.routes.detection import detection_routes
from app.routes.health import health_routes

def create_app():
    app = Flask(__name__)

    app.register_blueprint(detection_routes)
    app.register_blueprint(health_routes)

    return app