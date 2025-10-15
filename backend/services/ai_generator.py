import os
import json
import google.generativeai as genai
from typing import Union, List, Dict

# AI client
try:
    genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
    # Using the latest and fastest model
    model = genai.GenerativeModel('gemini-2.5-flash')
    print("AI model initialized successfully.")
except Exception as e:
    model = None
    print(f"❌ Failed to initialize AI model: {e}")


async def generate_summary(transcript: str) -> Union[str, None]:
    if not model: return None
    print("Generating summary...")
    prompt = f"Please provide a concise, easy-to-read summary of the following transcript. The summary should be in paragraphs long and highlight the key topics. Transcript:\n\n{transcript}"
    try:
        response = await model.generate_content_async(prompt)
        summary = response.text.strip()
        print("✅ Summary generated successfully.")
        return summary
    except Exception as e:
        print(f"❌  summary generation failed: {e}")
        return None

async def generate_study_notes(transcript: str) -> Union[str, None]:
    if not model: return None
    print("Generating study notes...")
    prompt = f"Create structured, hierarchical start to end every point to point study notes from the following transcript. Use Markdown for formatting (headers, sub-headers, and bullet points). Focus on key concepts and definitions. Transcript:\n\n{transcript}"
    try:
        response = await model.generate_content_async(prompt)
        notes = response.text.strip()
        print("✅ Study notes generated successfully.")
        return notes
    except Exception as e:
        print(f"❌ Notes generation failed: {e}")
        return None

def _clean_json_response(response_text: str) -> str:
    """Helper to strip markdown ```json fencing from AI response."""
    return response_text.strip().replace("```json", "").replace("```", "")

async def generate_quiz(transcript: str) -> Union[List[Dict], None]:
    if not model: return None
    print("Generating quiz...")
    prompt = f"""
    Create exactly 10 multiple-choice quiz questions based on the following transcript.
    Return the output as a valid JSON object with a single key "questions" which is an array of objects. Each object must have these exact keys: "question", "options" (an array of 4 strings), "correct" (the 0-indexed integer of the correct answer), and "explanation".
    Transcript:
    {transcript}
    """
    try:
        response = await model.generate_content_async(prompt)
        cleaned_json_str = _clean_json_response(response.text)
        quiz_data = json.loads(cleaned_json_str)
        print("✅ Quiz generated successfully.")
        return quiz_data.get("questions")
    except Exception as e:
        print(f"❌ Quiz generation failed: {e}")
        return None

async def generate_flashcards(transcript: str) -> Union[List[Dict], None]:
    if not model: return None
    print("Generating flashcards...")
    prompt = f"""
    Analyze the following transcript and create 10 flashcards focusing on key terms, definitions, and concepts.

    **CRITICAL INSTRUCTIONS:**
    1.  Your entire response MUST be a single, valid JSON object.
    2.  The root of the object must have one key: "flashcards".
    3.  The value of "flashcards" must be an array of JSON objects.
    4.  Each object in the array must have exactly two keys: "front" (a string) and "back" (a string).
    5.  Ensure all JSON syntax is correct, including commas between objects in the array.
    6.  Do not include any text or markdown formatting like ```json before or after the JSON object.

    Transcript:
    ---
    {transcript}
    ---
    """
    try:
        response = await model.generate_content_async(prompt)
        cleaned_json_str = _clean_json_response(response.text)
        flashcard_data = json.loads(cleaned_json_str)
        print("✅ Flashcards generated successfully.")
        return flashcard_data.get("flashcards")
    except Exception as e:
        print(f"❌ Flashcards generation failed: {e}")
        return None