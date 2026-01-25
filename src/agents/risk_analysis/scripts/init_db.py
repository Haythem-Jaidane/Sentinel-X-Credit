import sys
import os
import json
import logging
from dotenv import load_dotenv

# --- 1. BOOTSTRAP ENVIRONMENT ---
current_dir = os.path.dirname(os.path.abspath(__file__))
project_root = os.path.abspath(os.path.join(current_dir, '..'))

env_path = os.path.join(project_root, '.env')
if os.path.exists(env_path):
    load_dotenv(env_path)
    print(f"✅ Environment loaded from: {env_path}")
else:
    print("⚠️  Warning: .env file not found.")

sys.path.append(project_root)

# --- 2. IMPORTS ---
from app.services.vector_db import VectorDBService

# Setup logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def main():
    logger.info("--- Starting Database Initialization ---")
    
    # Initialize Service
    try:
        db_service = VectorDBService()
    except Exception as e:
        logger.error(f"Failed to connect to Qdrant: {e}")
        return

    # 1. Create Schema (Idempotent)
    db_service.create_schema()

    # 2. Check Data State
    try:
        count = db_service.client.count(db_service.collection_name).count
        if count > 0:
            logger.info(f"Database already contains {count} records. Seeding skipped.")
            return
    except Exception as e:
        logger.error(f"Error checking collection count: {e}")
        return

    # 3. Load Seed Data
    data_file_path = os.path.join(project_root, "data", "history.json")
    if not os.path.exists(data_file_path):
        logger.error(f"Seed file not found at: {data_file_path}")
        return

    try:
        with open(data_file_path, "r") as f:
            raw_data = json.load(f)
    except json.JSONDecodeError:
        logger.error("Failed to decode history.json. Check file format.")
        return

    # 4. Insert Data (Using the logic from the service)
    logger.info(f"Seeding {len(raw_data)} records...")
    try:
        inserted_count = db_service.upsert_records(raw_data)
        logger.info(f"✅ Successfully inserted {inserted_count} records.")
    except Exception as e:
        logger.error(f"❌ Failed to insert records: {e}")

if __name__ == "__main__":
    main()