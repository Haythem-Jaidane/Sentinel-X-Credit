import pytest
import json
import os
import requests
from fastapi.testclient import TestClient
from app.main import app

# --- CONFIGURATION LOGIC ---
# We check if we are running in "Docker Mode" via a temporary env var.
# This does NOT read from your .env file, only from the command line.
TEST_MODE = os.getenv("TEST_MODE", "local") 
DOCKER_URL = "http://localhost:8000"

print(f"\n⚙️  TEST MODE: {TEST_MODE.upper()}")

class DockerClient:
    """A wrapper to make 'requests' look like 'TestClient'"""
    def get(self, path, **kwargs):
        return requests.get(f"{DOCKER_URL}{path}", **kwargs)
        
    def post(self, path, **kwargs):
        return requests.post(f"{DOCKER_URL}{path}", **kwargs)

# Select the correct client
if TEST_MODE == "docker":
    print(f"🚀 Targeting Running Docker Container at {DOCKER_URL}")
    client = DockerClient()
else:
    print("🧪 Targeting Local In-Memory App (FastAPI TestClient)")
    client = TestClient(app)
# ---------------------------

# Standard Test Data
RISKY_APPLICANT = {
    "applicant_id": "test_risky_01",
    "net_income": 2500.0,
    "monthly_debt": 1500.0,
    "dti": 0.60,
    "disposable_income": 1000.0,
    "emp_duration": "Unemployed",
    "residential_status": "RENT",
    "banking_tenure": 12,
    "nsf_count": 5,
    "overdraft_usage": 90.0,
    "gambling_percent": 40.0,
    "loan_amount": 5000.0,
    "loan_purpose": "vacation"
}

def test_health():
    """Check if API is alive"""
    try:
        response = client.get("/health")
    except requests.exceptions.ConnectionError:
        pytest.fail(f"❌ Could not connect to Docker at {DOCKER_URL}. Is it running?")

    assert response.status_code == 200
    # Assuming your main.py health endpoint returns this structure
    # Adjust "status" key if your actual API returns something different like "mode"
    json_resp = response.json()
    assert "status" in json_resp or "mode" in json_resp

def test_analyze_endpoint():
    """
    Test the full loop and PRINT the full AI response.
    """
    print("\n⏳ Testing Risk Analysis (RAG + Gemini)...")
    
    response = client.post("/api/v1/analyze", json=RISKY_APPLICANT)
    
    assert response.status_code == 200
    data = response.json()
    
    # Debug Print
    print("\n" + "="*40)
    print("🤖 FULL AI RESPONSE:")
    print("="*40)
    print(json.dumps(data, indent=2))
    print("="*40 + "\n")

    # Assertions based on endpoints.py return structure:
    assert "decision" in data
    assert "evidence" in data
    
    # Check that decision contains actual AI output
    decision_body = data["decision"]
    assert "decision" in decision_body  # The internal AI decision string
    assert "reasoning" in decision_body
    
    print(f"✅ AI Decision Summary: {decision_body['decision']}")

def test_teach_endpoint():
    print("\n⏳ Testing Learning/Teach Endpoint...")
    
    training_data = RISKY_APPLICANT.copy()
    training_data["outcome"] = "REJECTED"
    
    response = client.post("/api/v1/teach", json=training_data)
    
    assert response.status_code == 200
    assert response.json()["status"] == "success"
    print("✅ Successfully taught the AI a new case.")