import google.generativeai as genai
from config import GEMINI_API_KEY

genai.configure(api_key=GEMINI_API_KEY)


def call_gemini(prompt: str, max_output_tokens: int = 500):

    try:
        response = genai.generate_text(
            model="gemini-1.0",
            prompt=prompt,
            max_output_tokens=max_output_tokens
        )

        if hasattr(response, "text") and response.text:
            return response.text

        candidates = getattr(response, "candidates", None)
        if candidates and len(candidates) > 0:
            cand = candidates[0]
            return getattr(cand, "output", getattr(cand, "content", str(cand)))

        if hasattr(response, "output"):
            return response.output

        if hasattr(response, "result"):
            return str(response.result)

        return str(response)

    except Exception as exc:
       
        return f"Error calling Gemini: {exc}"