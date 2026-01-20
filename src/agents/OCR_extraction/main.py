from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
import pytesseract
from PIL import Image
import cv2
import numpy as np

app = FastAPI()

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

def preprocess_image(image_bytes):
    np_img = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(np_img, cv2.IMREAD_GRAYSCALE)

    return img

@app.post("/ocr")
async def extract_text(file: UploadFile = File(...), lang: str = "eng"):
    try:
        image_bytes = await file.read()
        img = preprocess_image(image_bytes)

        text = pytesseract.image_to_string(img, lang=lang, config="--psm 6")

        return JSONResponse({
            "filename": file.filename,
            "language": lang,
            "text": text.strip()
        })

    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)