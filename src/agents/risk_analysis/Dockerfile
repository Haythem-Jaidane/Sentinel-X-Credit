# 1. Base Image
FROM python:3.11-slim

# 2. Set Environment Variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 

# 3. Create a non-root user
RUN addgroup --system appgroup && adduser --system --group appuser

# 4. Set Work Directory
WORKDIR /app

# --- START OF FIX ---
# Create a folder for AI Models and give 'appuser' permission to write there
RUN mkdir -p /app/model_cache
RUN chown -R appuser:appgroup /app/model_cache

# Tell HuggingFace & FastEmbed to use this writable folder
ENV HF_HOME=/app/model_cache
ENV FASTEMBED_CACHE_PATH=/app/model_cache
# --- END OF FIX ---

# 5. Install Dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# 6. Copy Application Code
COPY app ./app

# Ensure appuser owns the app code too (good practice)
RUN chown -R appuser:appgroup /app

# 7. Switch to non-root user
USER appuser

# 8. Expose Port
EXPOSE 8000

# 9. Run
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]