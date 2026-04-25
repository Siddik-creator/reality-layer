from flask import Blueprint, jsonify

health_routes = Blueprint("health", __name__)

@health_routes.route('/')
def home():
    return jsonify({"message": "Backend running successfully "})