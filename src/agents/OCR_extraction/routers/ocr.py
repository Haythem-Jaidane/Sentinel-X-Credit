from fastapi import APIRouter, File, UploadFile, Form
from fastapi.responses import JSONResponse
from services.ocr_service import extract_text_from_image, get_json_from_text

router = APIRouter()

@router.post("/ocr")
async def extract_text(file: UploadFile = File(...),format: str = Form("text"), lang: str = Form("eng")):
    try:
        image_bytes = await file.read()
        text = extract_text_from_image(image_bytes, lang)
        json_output = get_json_from_text(text,format)
        return JSONResponse(content=json_output)
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)
