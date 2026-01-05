from openai import openai
from config import OPENAI_API_KEY

client = OpenAI(api_key=OPENAI_API_KEY)

def call_openai(prompt: str):
    response = client.chat.completion.create(
        model="gpt-40-mini",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    return response.choices[0].message.content