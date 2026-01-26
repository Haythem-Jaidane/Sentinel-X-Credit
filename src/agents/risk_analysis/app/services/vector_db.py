import logging
import uuid
from typing import List, Tuple, Dict, Any

from qdrant_client import QdrantClient, models
from fastembed import TextEmbedding

from app.core.config import settings

logger = logging.getLogger(__name__)

class VectorDBService:
    def __init__(self):
        """
        Initialize connections only. No network calls or side effects here.
        """
        self.client = QdrantClient(
            url=settings.QDRANT_URL,
            api_key=settings.QDRANT_API_KEY
        )
        self.collection_name = settings.COLLECTION_NAME
        
        # Load embedding model
        self.embed_model = TextEmbedding(model_name="BAAI/bge-small-en-v1.5")

    def create_schema(self) -> None:
        """
        Defines the database schema. 
        Called ONLY by admin scripts (init_db.py).
        """
        if self.client.collection_exists(self.collection_name):
            logger.info(f"Using existing collection: {self.collection_name}")
            return

        logger.info(f"Creating new collection: {self.collection_name}")
        self.client.create_collection(
            collection_name=self.collection_name,
            vectors_config={
                "finance_vec": models.VectorParams(size=384, distance=models.Distance.COSINE),
                "behavior_vec": models.VectorParams(size=384, distance=models.Distance.COSINE),
            }
        )
        logger.info("Collection created successfully.")

    def _text_to_vectors(self, data: Dict[str, Any]) -> Tuple[List[float], List[float]]:
        """
        Internal Helper: Converts raw dictionary data into vector embeddings.
        """
        # Narrative 1: Financial Strength
        fin_text = (
            f"Net Income: {data.get('net_income', 0)}. "
            f"Monthly Debt: {data.get('monthly_debt', 0)}. "
            f"DTI Ratio: {data.get('dti', 0)}. "
            f"Disposable Income: {data.get('disposable_income', 0)}. "
            f"Loan Amount: {data.get('loan_amount', 0)}."
        )
        
        # Narrative 2: Behavioral Risk
        beh_text = (
            f"Employment: {data.get('emp_duration', 'Unknown')}. "
            f"Housing: {data.get('residential_status', 'Unknown')}. "
            f"Banking Tenure: {data.get('banking_tenure', 0)} months. "
            f"NSF Count: {data.get('nsf_count', 0)}. "
            f"Overdraft Usage: {data.get('overdraft_usage', 0)}%. "
            f"Gambling Activity: {data.get('gambling_percent', 0)}%."
        )

        # Generate Embeddings
        fin_vec = list(self.embed_model.embed([fin_text]))[0]
        beh_vec = list(self.embed_model.embed([beh_text]))[0]
        
        return fin_vec, beh_vec

    def upsert_records(self, records: List[Dict[str, Any]]) -> int:
        """
        Batch inserts records. Used by Seeding Script.
        """
        points = []
        for idx, record in enumerate(records):
            # --- FIX: INVALID ID HANDLING ---
            # Qdrant accepts ONLY Integers or UUIDs. "hist_001" is invalid.
            # We generate a UUID based on the string ID (Deterministic)
            raw_id = record.get("applicant_id", str(idx))
            
            # uuid5 creates a UUID based on a namespace + string. 
            # This ensures "hist_001" always becomes the SAME UUID every time.
            point_id = str(uuid.uuid5(uuid.NAMESPACE_DNS, str(raw_id)))
            
            f_vec, b_vec = self._text_to_vectors(record)
            
            points.append(models.PointStruct(
                id=point_id,
                vector={
                    "finance_vec": f_vec,
                    "behavior_vec": b_vec
                },
                payload=record # We keep the original "hist_001" here in the payload
            ))
        
        self.client.upsert(collection_name=self.collection_name, points=points)
        return len(points)

    async def insert_case(self, data: Dict[str, Any]):
        """
        Single insert. Used by the API Endpoint (/teach).
        """
        f_vec, b_vec = self._text_to_vectors(data)
        
        # Ensure we always use a valid UUID for new cases
        point = models.PointStruct(
            id=str(uuid.uuid4()), # Random UUID for new, live cases
            vector={
                "finance_vec": f_vec,
                "behavior_vec": b_vec
            },
            payload=data
        )
        
        self.client.upsert(collection_name=self.collection_name, points=[point])

    async def search_similar(self, data: Dict[str, Any], limit: int = 3) -> str:
        """
        Performs the RAG search.
        """
        f_vec, b_vec = self._text_to_vectors(data)
        
        results = self.client.query_points(
            collection_name=self.collection_name,
            prefetch=[
                models.Prefetch(query=f_vec, using="finance_vec", limit=limit*2),
                models.Prefetch(query=b_vec, using="behavior_vec", limit=limit*2),
            ],
            query=models.FusionQuery(fusion=models.Fusion.RRF),
            limit=limit,
            with_payload=True
        )
        
        evidence = [
            f"- Outcome: {hit.payload.get('outcome')} (Score: {hit.score:.2f})"
            for hit in results.points
        ]
        
        return "\n".join(evidence) if evidence else "No similar historical cases found."