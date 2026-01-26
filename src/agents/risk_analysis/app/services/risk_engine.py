import json
import asyncio
import logging
from typing import Dict, Any

from google import genai
from google.genai.errors import ClientError
from app.core.config import settings

logger = logging.getLogger(__name__)

class RiskEngine:
    def __init__(self):
        self.client = genai.Client(api_key=settings.GOOGLE_API_KEY)
        self.model_name = "gemini-flash-latest" 

    async def analyze(self, application_data: Dict[str, Any], history_evidence: str) -> Dict[str, Any]:
        """
        Analyzes risk using Gemini with RAG evidence.
        """
        prompt = self._build_prompt(application_data, history_evidence)
        
        # Retry Configuration
        max_retries = 3
        base_wait_time = 2  # Start with 2 seconds, exponential backoff is better

        loop = asyncio.get_running_loop()

        for attempt in range(max_retries):
            try:
                # Run blocking API call in executor
                response = await loop.run_in_executor(
                    None,
                    lambda: self.client.models.generate_content(
                        model=self.model_name,
                        contents=prompt,
                        config={"response_mime_type": "application/json"}
                    )
                )
                return self._parse_json_safely(response.text)

            except ClientError as e:
                if attempt < max_retries - 1 and (e.code == 429 or "RESOURCE_EXHAUSTED" in str(e)):
                    sleep_time = base_wait_time * (2 ** attempt) # Exponential backoff: 2s, 4s, 8s
                    logger.warning(f"Rate limit hit. Retrying in {sleep_time}s...")
                    await asyncio.sleep(sleep_time)
                else:
                    logger.error(f"Gemini API Error: {str(e)}")
                    raise e

        # Fallback if loop finishes without return
        raise RuntimeError("Max retries exceeded for AI Analysis.")

    def _build_prompt(self, data: dict, evidence: str) -> str:
        return f"""
        ACT AS A SENIOR CREDIT RISK OFFICER.
        
        INPUT DATA:
        {json.dumps(data, indent=2)}
        
        HISTORICAL EVIDENCE:
        {evidence}
        
        INSTRUCTIONS:
        1. Compare Input against Evidence.
        2. High gambling/NSF/Overdraft = REJECT.
        3. Matches "Approved" history = APPROVE.
        4. Return JSON ONLY.
        
        FORMAT:
        {{
            "decision": "APPROVED" | "REJECTED" | "MANUAL_REVIEW",
            "confidence": "High" | "Medium" | "Low",
            "reasoning": "Concise explanation.",
            "risk_factors": ["list", "of", "risks"]
        }}
        """

    def _parse_json_safely(self, text: str) -> dict:
        try:
            clean_text = text.strip().replace("```json", "").replace("```", "")
            return json.loads(clean_text)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse AI response: {text}")
            return {
                "decision": "MANUAL_REVIEW",
                "confidence": "Low",
                "reasoning": "AI returned invalid format.",
                "risk_factors": ["SYSTEM_ERROR"]
            }