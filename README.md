# 🛡️ Sentinel-X Credit

**Next-Generation AI Credit Risk Assessment System**

Sentinel-X Credit is a modular, microservices-based platform designed to automate loan application processing. It combines Optical Character Recognition (OCR) for document digitization with a Generative AI Risk Engine to provide instant, evidence-based credit decisions.

---

## 🚀 Project Status: Phase 2 Submission
**Current State:** Microservices Development & Core Logic Implementation.

- ✅ **Risk Analysis Engine:** Fully functional, Dockerized, and tested.
- 🚧 **OCR Agent:** Core extraction logic implemented.
- ✅ **Frontend Dashboard:** Next.js UI implemented and integrated with backend services.
- 🔜 **Next Phase:** API Gateway & Service Orchestration.

---

## 📂 Repository Structure

```text
Sentinel-X-Credit/
├── src/
│   ├── frontend/             # Next.js Web Dashboard for Loan Officers
│   │   └── my-app/           # Main Next.js project folder
│   └── agents/
│       ├── risk_analysis/    # The Core AI Brain (FastAPI + Gemini + Qdrant)
│       └── OCR_extraction/   # Document Processing Service
├── notebooks/                # Research and Prototyping
└── env/                      # Local environment configurations
🧠 Core Module: Risk Analysis Engine
The Risk Engine uses Retrieval-Augmented Generation (RAG) to compare new applicants against a vector database of historical loan outcomes.

🔌 API Integration
The system is designed for decoupled communication. The frontend sends application data to the Dockerized Risk Engine via the following endpoint:

Endpoint: POST http://localhost:8000/api/v1/analyze

Key Features:

Hybrid Analysis: Combines numerical financial data (DTI, Income) with behavioral data (Gambling, Overdrafts).

RAG Architecture: Vectorizes applicant data to find similar past cases using Qdrant.

Generative Decisioning: Uses Google Gemini to synthesize numerical data into a plain-English approval decision.

Production Ready: Fully containerized with Docker and tested with Pytest. 
🛠️ Installation & Setup
1. Start the Risk Engine (Backend)
Navigate to the agent directory and launch the containerized service:
cd src/agents/risk_analysis
# Ensure your .env file is configured with GOOGLE_API_KEY & QDRANT keys
docker-compose up --build -d 
Verify the backend is running at http://localhost:8000/docs.

2. Launch the Frontend Dashboard
The frontend is a modern dashboard built for Loan Officers to visualize risk scores. It is pre-configured to talk to the backend container on port 8000.
cd src/frontend/my-app
npm install
npm run dev
Access the UI at http://localhost:3000.
📄 OCR Extraction Module
A dedicated Python service for extracting text and key-value pairs from bank statements and ID documents.

Input: PDF/Images (Bank Statements).

Output: Structured JSON (Income, Expenses, Debt).

Integration: This module feeds processed data directly into the Risk Engine's analysis endpoint 
🗺️ Roadmap
[x] Phase 1: Research & Notebook Prototyping

[x] Phase 2: Core Microservices Development (Risk Engine Complete)

[x] Phase 3: Frontend-to-Backend Integration (/api/v1/analyze)

[ ] Phase 4: Full OCR-to-Risk Pipeline Automation

[ ] Phase 5: Service Orchestration & Production Deployment 
