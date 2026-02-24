import os
import requests
from dotenv import load_dotenv

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

def generate_questions(topic: str, difficulty: str, num_questions: int):

    prompt = f"""
    Generate {num_questions} {difficulty} level interview questions on {topic}.
    Return only a numbered list.
    """

    response = requests.post(
        "https://openrouter.ai/api/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": "mistralai/mistral-7b-instruct",
            "messages": [
                {"role": "user", "content": prompt}
            ]
        }
    )

    result = response.json()
    content = result["choices"][0]["message"]["content"]

    questions = content.split("\n")
    questions = [q.strip() for q in questions if q.strip() != ""]

    return questions