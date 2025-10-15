import asyncio
import os
import shutil
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Union

from services.downloader import download_video
from services.audio_extractor import extract_audio
from services.stt_service import transcribe_audio
from services.ai_generator import (
    generate_summary,
    generate_study_notes,
    generate_quiz,
    generate_flashcards,
)
from services.document_processor import extract_text_from_document

app = FastAPI(title="ResourceAnalyzer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)

class URLRequest(BaseModel):
    url: str
class TextRequest(BaseModel):
    text: str

@app.get("/")
async def root():
    return {"message": "ResourceAnalyzer API is running"}

async def generate_all_content(text_content: str, title: str):
    print("\n--- Generating AI Content ---")
    tasks = asyncio.gather(
        generate_summary(text_content),
        generate_study_notes(text_content),
        generate_quiz(text_content),
        generate_flashcards(text_content),
        return_exceptions=True
    )
    results = await tasks
    summary, notes, quiz, flashcards = [res if not isinstance(res, Exception) else None for res in results]
    return {
        "message": "Content generated successfully",
        "title": title,
        "transcription": text_content,
        "summary": summary,
        "notes": notes,
        "quiz": quiz,
        "flashcards": flashcards,
    }

@app.post("/process-url")
async def process_url_endpoint(request: URLRequest):
    SAVE_DIRECTORY = "temp_downloads"
    video_data = await download_video(request.url, SAVE_DIRECTORY)
    if not video_data.get('success'):
        raise HTTPException(status_code=500, detail=f"Failed to download video: {video_data.get('error')}")
    audio_path = await extract_audio(video_data.get('filepath'))
    if not audio_path:
        raise HTTPException(status_code=500, detail="Failed to extract audio from video.")
    transcript = await transcribe_audio(audio_path)
    if not transcript:
        raise HTTPException(status_code=500, detail="Failed to transcribe audio.")
    return await generate_all_content(transcript, video_data.get('title'))

@app.post("/process-file")
async def process_file_endpoint(file: UploadFile = File(...)):
    SAVE_DIRECTORY = "temp_downloads"
    os.makedirs(SAVE_DIRECTORY, exist_ok=True)
    file_path = os.path.join(SAVE_DIRECTORY, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    text_content = await extract_text_from_document(file_path, file.filename)
    if text_content is None:
        raise HTTPException(status_code=400, detail="Unsupported file type or failed to extract text.")
    return await generate_all_content(text_content, file.filename)

@app.post("/process-text")
async def process_text_endpoint(request: TextRequest):
    if not request.text or not request.text.strip():
        raise HTTPException(status_code=400, detail="Text content cannot be empty.")
    return await generate_all_content(request.text, "Direct Text Input")
    
@app.post("/process-video-file")
async def process_video_file_endpoint(file: UploadFile = File(...)):
    SAVE_DIRECTORY = "temp_downloads"
    os.makedirs(SAVE_DIRECTORY, exist_ok=True)
    file_path = os.path.join(SAVE_DIRECTORY, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    audio_path = await extract_audio(file_path)
    if not audio_path:
        raise HTTPException(status_code=500, detail="Failed to extract audio from video file.")
    transcript = await transcribe_audio(audio_path)
    if not transcript:
        raise HTTPException(status_code=500, detail="Failed to transcribe audio.")
    return await generate_all_content(transcript, file.filename)