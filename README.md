# Sentinel-X Credit

AI-assisted credit risk assessment — FastAPI backend (Gemini + Qdrant RAG) + Next.js loan officer dashboard.

---

## What's in here

| Module | Path | Status |
|---|---|---|
| Risk Analysis API | `src/agents/risk_analysis` | ✅ Implemented |
| Frontend Dashboard | `src/frontend` | ✅ Implemented |


---

## Architecture

```
Next.js UI
    │  POST /api/v1/analyze
    ▼
FastAPI (risk engine)
    │  embed narratives → FastEmbed (BAAI/bge-small-en-v1.5)
    ▼
Qdrant (hybrid vector search, RRF fusion)
    │  retrieved historical evidence
    ▼
Gemini (gemini-flash-latest)
    │  JSON decision + reasoning + risk factors
    ▼
API response → UI
```

---

## Quick Start

### 1. Backend (Docker)

```bash
cd src/agents/risk_analysis
cp .env.example .env
# Fill in your keys (see below), then:
docker-compose up --build
```

**`.env` required values:**
```dotenv
GOOGLE_API_KEY=your_gemini_key
QDRANT_URL=https://your-cluster.qdrant.io
QDRANT_API_KEY=your_qdrant_key
COLLECTION_NAME=credit_risk_v1
```

Verify it's running:
- Health: `http://localhost:8000/health`
- API docs: `http://localhost:8000/docs`

> **Heads up:** The Docker healthcheck uses `curl`, which isn't included in `python:3.11-slim` by default. If health checks fail, either install curl in the Dockerfile or remove the healthcheck from `docker-compose.yml`.

### 2. Frontend

```bash
cd src/frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

Start in **Demo mode** first (no backend needed). Switch to **Live mode** once the backend is up.

---

## API Endpoints

### `GET /health`
```json
{ "status": "operational", "mode": "cloud_connected" }
```

### `POST /api/v1/analyze`
Analyze a new applicant. Returns decision + RAG evidence.

```bash
curl -X POST http://localhost:8000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "applicant_id": "new_120",
    "net_income": 3200,
    "monthly_debt": 1400,
    "dti": 0.44,
    "disposable_income": 800,
    "emp_duration": "<1 yr",
    "residential_status": "RENT",
    "nsf_count": 2,
    "overdraft_usage": 600,
    "gambling_percent": 8,
    "loan_amount": 9000
  }'
```

Response shape:
```json
{
  "decision": {
    "decision": "REJECTED",
    "confidence": "High",
    "reasoning": "...",
    "risk_factors": ["High DTI", "Recent NSF activity"]
  },
  "evidence": "- Outcome: REJECTED (Score: 0.82)\n- Outcome: APPROVED (Score: 0.74)"
}
```

### `POST /api/v1/teach`
Add a labeled historical case to Qdrant (used to improve future decisions).

```bash
curl -X POST http://localhost:8000/api/v1/teach \
  -H "Content-Type: application/json" \
  -d '{
    "applicant_id": "hist_9001",
    "net_income": 7000,
    "monthly_debt": 900,
    "dti": 0.13,
    "disposable_income": 4500,
    "emp_duration": ">2 yr",
    "residential_status": "OWN",
    "banking_tenure": 72,
    "nsf_count": 0,
    "overdraft_usage": 0,
    "gambling_percent": 0,
    "loan_amount": 25000,
    "loan_purpose": "home_improvement",
    "outcome": "APPROVED"
  }'
```

---

## Known Issues

- **Seed data missing** — `scripts/init_db.py` expects `data/history.json`, which doesn't exist yet. Bulk seeding won't work until you create it.
- **Frontend API URL hardcoded** — Live mode points to `http://localhost:8000` directly in `app/page.tsx`. The `NEXT_PUBLIC_API_URL` env var in `.env.local.example` is defined but not wired up.
- **Feature mismatch** — The UI doesn't send `banking_tenure` or `loan_purpose`, so RAG evidence quality will be slightly weaker than what the teach schema expects.
- **CORS is fully open (`*`)** — Fine for local dev, lock it down before any production deployment.

---

## Tests

```bash
# Backend (from src/agents/risk_analysis)
pytest -v                        # local FastAPI tests
TEST_MODE=docker pytest -v       # against running Docker container

# Frontend (from src/frontend)
npm run lint
npm run build
```

---

## Local Python (no Docker)

```bash
cd src/agents/risk_analysis
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```