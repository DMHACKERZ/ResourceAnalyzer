import os
import re
from pytube import YouTube
import yt_dlp

async def _download_with_pytube(url: str, save_path: str) -> dict:
    """Tries downloading with Pytube."""
    try:
        print("--- Attempting download with Pytube ---")
        yt = YouTube(url)
        stream = yt.streams.filter(progressive=True, file_extension='mp4').order_by('resolution').desc().first()
        if not stream:
            return {'success': False, 'error': 'No progressive MP4 stream found.'}

        filepath = stream.download(output_path=save_path)
        print("--- Pytube download successful ---")
        return {'success': True, 'title': yt.title, 'filepath': filepath}
    except Exception as e:
        print(f"--- Pytube failed: {e} ---")
        return {'success': False, 'error': str(e)}

async def _download_with_yt_dlp(url: str, save_path: str) -> dict:
    """Tries downloading with yt-dlp as a fallback."""
    try:
        print("--- Attempting download with yt-dlp ---")

        # Clean Shorts URL
        match = re.search(r"youtube\.com/shorts/([^?]+)", url)
        if match:
            video_id = match.group(1)
            url = f"https://www.youtube.com/watch?v={video_id}"

        ydl_opts = {
            'format': 'best[ext=mp4]/best',
            'outtmpl': os.path.join(save_path, '%(title)s.%(ext)s'),
            'merge_output_format': 'mp4',
            'noplaylist': True,
        }
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=True)
            filepath = ydl.prepare_filename(info)

        print("--- yt-dlp download successful ---")
        return {'success': True, 'title': info.get('title'), 'filepath': filepath}
    except Exception as e:
        print(f"--- yt-dlp failed: {e} ---")
        return {'success': False, 'error': str(e)}

async def download_video(url: str, save_path: str) -> dict:
    """
    Main download function. Tries Pytube first, then falls back to yt-dlp.
    """
    os.makedirs(save_path, exist_ok=True)

    # Try Pytube
    result = await _download_with_pytube(url, save_path)
    if result['success']:
        return result

    # If Pytube fails, try yt-dlp
    print("Pytube failed. Falling back to yt-dlp.")
    result = await _download_with_yt_dlp(url, save_path)
    return result