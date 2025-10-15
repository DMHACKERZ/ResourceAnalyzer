import os
import requests
import asyncio
import time
from dotenv import load_dotenv
from typing import Union
import openai

load_dotenv()

HF_API_KEY = os.getenv("HUGGINGFACE_API_KEY")
ASSEMBLYAI_API_KEY = os.getenv("ASSEMBLYAI_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")


def _transcribe_with_huggingface(audio_path: str) -> Union[str, None]:
    if not HF_API_KEY:
        print("Hugging Face API key not found, skipping.")
        return None
    API_URL = "https://api-inference.huggingface.co/models/facebook/wav2vec2-base-960h"
    headers = {"Authorization": f"Bearer {HF_API_KEY}"}
    try:
        with open(audio_path, "rb") as f:
            audio_data = f.read()
        response = requests.post(API_URL, headers=headers, data=audio_data, timeout=120)
        response.raise_for_status()
        transcript = response.json().get("text", "").strip()
        if transcript:
            print("✅ Hugging Face transcription successful.")
            return transcript
        return None
    except Exception as e:
        print(f"❌ Hugging Face Error: {type(e).__name__} - {e}")
        return None

def _transcribe_with_assemblyai(audio_path: str) -> Union[str, None]:
    if not ASSEMBLYAI_API_KEY:
        print("AssemblyAI API key not found, skipping.")
        return None
    BASE_URL = "https://api.assemblyai.com/v2"
    headers = {'authorization': ASSEMBLYAI_API_KEY}
    try:
        # Step 1: Upload
        upload_headers = {**headers, 'Content-Type': 'application/octet-stream'}
        with open(audio_path, 'rb') as f:
            upload_response = requests.post(f"{BASE_URL}/upload", headers=upload_headers, data=f, timeout=120)
        upload_response.raise_for_status()
        audio_url = upload_response.json()["upload_url"]

        # Step 2: Transcribe & Poll
        json_payload = {"audio_url": audio_url}
        transcript_response = requests.post(f"{BASE_URL}/transcript", json=json_payload, headers=headers, timeout=30)
        transcript_response.raise_for_status()
        transcript_id = transcript_response.json()['id']
        polling_endpoint = f"{BASE_URL}/transcript/{transcript_id}"

        while True:
            polling_response = requests.get(polling_endpoint, headers=headers, timeout=30)
            polling_response.raise_for_status()
            polling_result = polling_response.json()
            if polling_result['status'] == 'completed':
                transcript = polling_result.get('text', "").strip()
                if transcript:
                    print("✅ AssemblyAI transcription successful.")
                    return transcript
                return None
            elif polling_result['status'] == 'error':
                raise Exception(f"Transcription failed: {polling_result.get('error')}")
            print("AssemblyAI transcription is processing...")
            time.sleep(5)
    except Exception as e:
        print(f"❌ AssemblyAI Error: {type(e).__name__} - {e}")
        return None

def _transcribe_with_openai(audio_path: str) -> Union[str, None]:
    if not OPENAI_API_KEY:
        print("OpenAI API key not found, skipping.")
        return None
    try:
        client = openai.OpenAI(api_key=OPENAI_API_KEY)
        with open(audio_path, "rb") as audio_file:
            transcript_obj = client.audio.transcriptions.create(
                model="whisper-1", file=audio_file, response_format="text"
            )
        transcript = transcript_obj.strip()
        if transcript:
            print("✅ OpenAI transcription successful.")
            return transcript
        return None
    except Exception as e:
        print(f"❌ OpenAI Error: {type(e).__name__} - {e}")
        return None


async def transcribe_audio(audio_path: str) -> Union[str, None]:
    """
    Main transcription function with re-ordered failover logic.
    Tries AssemblyAI -> Hugging Face -> OpenAI.
    """
    if not os.path.exists(audio_path):
        print(f"Audio file not found at: {audio_path}")
        return None

    # --- Attempt 1: AssemblyAI (Primary) ---
    print("\n--- Attempting Transcription with AssemblyAI ---")
    transcript = await asyncio.to_thread(_transcribe_with_assemblyai, audio_path)
    if transcript:
        return transcript

    # --- Attempt 2: Hugging Face (Fallback 1) ---
    print("\n--- AssemblyAI failed. Falling back to Hugging Face ---")
    transcript = await asyncio.to_thread(_transcribe_with_huggingface, audio_path)
    if transcript:
        return transcript

    # --- Attempt 3: OpenAI (Fallback 2) ---
    print("\n--- Hugging Face failed. Falling back to OpenAI ---")
    transcript = await asyncio.to_thread(_transcribe_with_openai, audio_path)
    if transcript:
        return transcript

    # --- Final Failure ---
    print("\n--- All transcription services failed. ---")
    return None