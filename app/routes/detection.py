from flask import Blueprint, request, jsonify
from app.services.news_detection import analyze_text
from app.utils.score_utils import generate_score

detection_routes = Blueprint("detection", __name__)

@detection_routes.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    user_input = data.get("text")

    # AI analysis
    ai_output = analyze_text(user_input)

    # Score generation
    score, verdict = generate_score(ai_output)

    # Final response
    return jsonify({
        "input": user_input,
        "truth_score": score,
        "verdict": verdict,
        "explanation": ai_output
    })