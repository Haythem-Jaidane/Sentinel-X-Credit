import os
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
TESSERACT_CMD = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

