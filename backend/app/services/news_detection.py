import random
import time

def detect_fake_news(text):
    """
    Detect if a news article or text is fake.
    This is a placeholder implementation that simulates detection.
    In production, this would use NLP models and fact-checking APIs.
    """
    time.sleep(1)  # Simulate processing time
    
    # Simulate detection based on text characteristics
    text_length = len(text)
    exclamation_count = text.count('!')
    caps_ratio = sum(1 for c in text if c.isupper()) / max(len(text), 1)
    
    # Higher chance of fake with more exclamations and caps
    base_confidence = random.uniform(0.1, 0.8)
    manipulation_factor = (exclamation_count * 0.05) + (caps_ratio * 0.3)
    confidence = min(base_confidence + manipulation_factor, 0.95)
    
    is_fake = confidence > 0.55
    
    indicators = []
    if confidence > 0.7:
        indicators = [
            "Emotionally charged language detected",
            "Unverified claims present",
            "Sensationalist tone identified",
            "Lack of credible sources"
        ]
    elif confidence > 0.5:
        indicators = [
            "Some unverified information",
            "Potentially misleading statements"
        ]
    else:
        indicators = [
            "Neutral tone detected",
            "Factual statements identified",
            "No sensationalist language"
        ]
    
    # Source credibility simulation
    sources = ["Unknown", "Social Media", "Blog", "News Outlet", "Verified Source"]
    detected_source = random.choice(sources)
    source_credibility = random.uniform(0.2, 0.9)
    
    return {
        'type': 'news',
        'is_fake': is_fake,
        'confidence': round(confidence * 100, 2),
        'authenticity_score': round((1 - confidence) * 100, 2),
        'indicators': indicators[:3],
        'text_analysis': {
            'word_count': len(text.split()),
            'emotional_language_score': round(random.uniform(0, confidence), 2),
            'factual_score': round(random.uniform(0, 1 - confidence), 2),
            'credibility_score': round(source_credibility * 100, 2)
        },
        'source_analysis': {
            'detected_tone': 'Sensationalist' if confidence > 0.6 else 'Neutral',
            'claim_verification': 'Unverified' if confidence > 0.6 else 'Likely Verified',
            'source_type': detected_source
        },
        'recommendation': 'High probability of misinformation' if is_fake else 'Likely authentic content',
        'status': 'completed'
    }

