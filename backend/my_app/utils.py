import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

api_key = os.getenv("OPENROUTER_API_KEY")

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=api_key,
    default_headers={
        "HTTP-Referer": "http://localhost:8000",  
        "X-Title": "AI Chatbot Web App"
    }
)

def get_openai_response(prompt):
    response = client.chat.completions.create(
        model="mistralai/mixtral-8x7b-instruct",  
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": prompt}
        ]
    )
    return response.choices[0].message.content


if __name__ == "__main__":
    print(get_openai_response("Hello! How are you?"))
