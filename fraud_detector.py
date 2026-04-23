# -*- coding: utf-8 -*-
"""
Sentinel-X-Credit: Fraud Detection Module
Analyzes PDF metadata to ensure document integrity.
"""

!pip install pymupdf

import fitz # Importation de PyMuPDF

def detecter_fraude_metadata(chemin_pdf):
    # Ouvrir le document PDF
    doc = fitz.open(chemin_pdf)
    metadata = doc.metadata

    # Liste des logiciels de retouche suspects
    logiciels_suspects = ["Photoshop", "Illustrator", "InDesign", "Canva", "GIMP"]

    createur = metadata.get('creator', '')
    producteur = metadata.get('producer', '')

    # Vérification
    for logiciel in logiciels_suspects:
        if logiciel.lower() in createur.lower() or logiciel.lower() in producteur.lower():
            return f"⚠️ Alerte Fraude : Document édité avec {logiciel}"

    return "✅ Document Intègre (Métadonnées conformes)"
    # Remplace 'ton_fichier.pdf' par le nom du fichier que tu as téléchargé
resultat = detecter_fraude_metadata('exemple-cv-etudient.jpg')
print(resultat)
