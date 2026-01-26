from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.vector_db import VectorDBService
from app.services.risk_engine import RiskEngine
from loguru import logger 

router = APIRouter()

# Initialize Services
vector_db = VectorDBService()
risk_engine = RiskEngine()

# --- Schema Definitions ---
class TrainingCase(BaseModel):
    applicant_id: str | None = None
    net_income: float
    monthly_debt: float
    dti: float
    disposable_income: float
    emp_duration: str
    residential_status: str
    banking_tenure: int
    nsf_count: int
    overdraft_usage: float
    gambling_percent: float
    loan_amount: float
    loan_purpose: str
    outcome: str  # REQUIRED for training

# --- Endpoints ---

@router.post("/teach")
async def add_data_to_qdrant(case: TrainingCase):
    """
    Takes the features, creates vectors, and saves to Qdrant.
    """
    logger.info(f"📚 TEACHING MODE: Learning new case for Applicant={case.applicant_id}")
    
    try:
        # Convert Pydantic model to dict
        data = case.model_dump() # 'model_dump' is modern Pydantic v2 (was .dict())
        
        # Call the exact method name from vector_db.py
        await vector_db.insert_case(data)
            
        logger.success("✅ Knowledge Base Updated Successfully.")
        return {"status": "success", "message": "Case added to Qdrant."}
    except Exception as e:
        logger.error(f"❌ LEARNING FAILED: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analyze")
async def analyze_risk(data: dict):
    """
    Analyzes risk based on input data (Dict) and Qdrant evidence.
    """
    app_id = data.get("applicant_id", "Unknown")
    logger.info(f"📥 RECEIVED APPLICATION: ID={app_id} | Loan=${data.get('loan_amount', 0)}")

    try:
        # 1. Search Evidence
        logger.debug("🔍 Fetching RAG evidence from Qdrant...")
        evidence = await vector_db.search_similar(data)

        # 2. Analyze with Gemini
        logger.debug("🤖 Sending data to Gemini for analysis...")
        result = await risk_engine.analyze(data, evidence)
        
        # 3. Log Success
        decision_val = result.get("decision", "UNKNOWN")
        logger.success(f"✅ ANALYSIS COMPLETE: Decision={decision_val} | ID={app_id}")
        
        return {"decision": result, "evidence": evidence}

    except Exception as e:
        logger.error(f"❌ ERROR processing application: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))