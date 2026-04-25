from dotenv import load_dotenv
import os
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=api_key)

def analyze_text(user_input):
    response = client.models.generate_content(
        model="gemini-1.5-flash",
        contents=f"Check whether this news is real or fake and explain clearly: {user_input}"
    )
    
    return response.text