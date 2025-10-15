from moviepy.editor import VideoFileClip
import os
from typing import Union

async def extract_audio(video_path: str) -> Union[str, None]:
    """
    Extracts audio from a video file and saves it as a WAV file.
    """
    if not os.path.exists(video_path):
        print(f"Video file not found at: {video_path}")
        return None

    try:
        video_clip = VideoFileClip(video_path)
        audio_path = os.path.splitext(video_path)[0] + '.wav'
        video_clip.audio.write_audiofile(audio_path)
        video_clip.close()
        return audio_path
    except Exception as e:
        print(f"Audio extraction failed: {str(e)}")
        return None