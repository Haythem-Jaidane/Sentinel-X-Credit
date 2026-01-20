import pytesseract
from PIL import Image
import cv2
import numpy as np
from google import genai
from core.config import GEMINI_API_KEY, TESSERACT_CMD
import json

pytesseract.pytesseract.tesseract_cmd = TESSERACT_CMD
client = genai.Client(api_key=GEMINI_API_KEY)

def preprocess_image(image_bytes):
    np_img = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(np_img, cv2.IMREAD_GRAYSCALE)
    return img

def extract_text_from_image(image_bytes: bytes, lang: str = "eng"):
    img = preprocess_image(image_bytes)
    text = pytesseract.image_to_string(img, lang=lang, config="--psm 6")
    return text

def get_json_from_text(text: str,format: str):
    prompt = f"""
    Below is raw OCR text from a document. 
    Extract the requested details into a valid JSON object.
    
    Raw Text:
    ---
    {text.strip()}
    ---

    Required JSON Structure:
    {json.loads(format)}
    """

    response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=genai.types.GenerateContentConfig(
                response_mime_type='application/json'
            )
        )

    return json.loads(response.text)
