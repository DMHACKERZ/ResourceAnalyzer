import os
import fitz  # PyMuPDF for PDFs
import docx  # python-docx for Word documents
import pptx  # python-pptx for PowerPoint presentations
from typing import Union

def _extract_text_from_pdf(filepath: str) -> str:
    """Extracts text from a PDF file."""
    text = ""
    with fitz.open(filepath) as doc:
        for page in doc:
            text += page.get_text()
    return text

def _extract_text_from_docx(filepath: str) -> str:
    """Extracts text from a DOCX file."""
    doc = docx.Document(filepath)
    return "\n".join([para.text for para in doc.paragraphs])

def _extract_text_from_pptx(filepath: str) -> str:
    """Extracts text from a PPTX file."""
    prs = pptx.Presentation(filepath)
    text = ""
    for slide in prs.slides:
        for shape in slide.shapes:
            if hasattr(shape, "text"):
                text += shape.text + "\n"
    return text

async def extract_text_from_document(filepath: str, filename: str) -> Union[str, None]:
    """
    Extracts text from an uploaded document based on its file extension.
    """
    try:
        print(f"Extracting text from document: {filename}")
        if filename.endswith(".pdf"):
            text = _extract_text_from_pdf(filepath)
        elif filename.endswith(".docx"):
            text = _extract_text_from_docx(filepath)
        elif filename.endswith(".pptx"):
            text = _extract_text_from_pptx(filepath)
        else:
            return None # Unsupported file type

        print("✅ Text extracted from document successfully.")
        return text
    except Exception as e:
        print(f"❌ Failed to extract text from document: {e}")
        return None