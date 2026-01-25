from pydantic import BaseModel, Field
from typing import List, Optional

# INPUT: What the OCR Agent sends us
class LoanApplication(BaseModel):
    applicant_id: str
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

# OUTPUT: What we send back to the Frontend/User
class RiskAssessment(BaseModel):
    applicant_id: str
    decision: str = Field(..., description="APPROVE or REJECT")
    confidence: str
    reasoning: str
    risk_factors: List[str]
    historical_evidence: str