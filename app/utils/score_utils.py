def generate_score(ai_output):
    text = ai_output.lower()

    if "fake" in text:
        return 30, "Fake"
    elif "true" in text or "real" in text:
        return 80, "Likely True"
    else:
        return 50, "Uncertain"