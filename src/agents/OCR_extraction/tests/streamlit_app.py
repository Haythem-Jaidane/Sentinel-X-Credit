import streamlit as st
import requests
from PIL import Image
import io

st.title("OCR API Interface")

# Endpoint URL
api_url = "http://127.0.0.1:8000/ocr"

# File uploader
uploaded_file = st.file_uploader("Choose an image...", type=["jpg", "jpeg", "png"])

if uploaded_file is not None:
    # Display the uploaded image
    image = Image.open(uploaded_file)
    st.image(image, caption="Uploaded Image", use_column_width=True)

    # Language selection
    lang = st.text_input("Language", "eng")

    # Format selection
    format = st.text_input("Format", "text")

    # Submit button
    if st.button("Extract Text"):
        with st.spinner("Extracting text..."):
            # Prepare the files and data for the request
            files = {"file": (uploaded_file.name, uploaded_file.getvalue(), uploaded_file.type)}
            data = {"lang": lang, "format": format}

            try:
                # Send the request to the API
                response = requests.post(api_url, files=files, data=data)

                if response.status_code == 200:
                    # Display the result
                    st.success("Text extracted successfully!")
                    st.json(response.json())
                else:
                    st.error(f"Error from API: {response.status_code}")
                    st.json(response.json())

            except requests.exceptions.RequestException as e:
                st.error(f"Error connecting to the API: {e}")
