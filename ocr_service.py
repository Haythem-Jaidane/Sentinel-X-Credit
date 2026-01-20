Finalisation du service OCR
import pytesseract
from PIL import Image

def extract_text_from_image(image_path):
    """
    Extrait le texte d'une image. 
    Code testé avec succès par Ferdaous sur Colab.
    """
    try:
        image = Image.open(image_path)
        extracted_text = pytesseract.image_to_string(image)
        return extracted_text
    except Exception as e:
        return f"Erreur : {e}"