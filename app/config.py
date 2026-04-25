import os

class Config:
    DEBUG = True
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")