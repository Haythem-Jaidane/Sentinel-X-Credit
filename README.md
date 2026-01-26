# 🛡️ Sentinel-X Credit

**Next-Generation AI Credit Risk Assessment System**

Sentinel-X Credit is a modular, microservices-based platform designed to automate loan application processing. It combines Optical Character Recognition (OCR) for document digitization with a Generative AI Risk Engine to provide instant, evidence-based credit decisions.

---

## 🚀 Project Status: Phase 2 Submission
**Current State:** Microservices Development & Core Logic Implementation.

- ✅ **Risk Analysis Engine:** Fully functional, Dockerized, and tested.
- 🚧 **OCR Agent:** Core extraction logic implemented.
- 🚧 **Frontend:** Next.js Dashboard UI implemented.
- 🔜 **Next Phase:** End-to-End API Integration.

---

## 📂 Repository Structure

The project follows a monorepo structure separating the User Interface from the AI Agents.

```text
Sentinel-X-Credit/
├── src/
│   ├── frontend/             # Next.js Web Dashboard for Loan Officers
│   └── agents/
│       ├── risk_analysis/    # The Core AI Brain (FastAPI + Gemini + Qdrant)
│       └── OCR_extraction/   # Document Processing Service
├── notebooks/                # Research and Prototyping
└── env/                      # Local environment configurations
🧠 Core Module: Risk Analysis Engine
The Risk Engine is the heart of Sentinel-X. It uses Retrieval-Augmented Generation (RAG) to compare new applicants against a vector database of historical loan outcomes.

Key Features
Hybrid Analysis: Combines numerical financial data (DTI, Income) with behavioral data (Gambling, Overdrafts).

RAG Architecture: Vectorizes applicant data to find similar past cases using Qdrant.

Generative Decisioning: Uses Google Gemini to synthesize numerical data and historical evidence into a plain-English approval decision.

Production Ready: Fully containerized with Docker and tested with Pytest.

🛠️ How to Run the Risk Engine (Standalone)
Since the system is decoupled, you can run and test the Risk Engine independently.

Prerequisites: Docker & Docker Compose.

Navigate to the agent directory:

Bash

cd src/agents/risk_analysis
Configure Environment: Ensure your .env file is present in src/agents/risk_analysis/ with:

QDRANT_URL

QDRANT_API_KEY

GOOGLE_API_KEY

Start the Service:

Bash

docker-compose up --build -d
Test the API: You can test the live Docker container using the included test suite. Note: Use the TEST_MODE flag to target the Docker container instead of the local code.

Bash

# Run integration tests against the running container
TEST_MODE=docker pytest tests/test_api.py
Access Documentation: Once running, open your browser to:

Swagger UI: http://localhost:8000/docs

🖥️ Frontend Dashboard
The frontend is a modern dashboard built for Loan Officers to visualize risk scores and upload documents.

Tech Stack: Next.js 14, TypeScript, Tailwind CSS, Shadcn UI.

Setup (Development Mode)
Navigate to the frontend folder: cd src/frontend

Install dependencies:

Bash

npm install
# or
pnpm install
Run development server:

Bash

npm run dev
📄 OCR Extraction Module
A dedicated Python service for extracting text and key-value pairs from bank statements and ID documents.

Input: PDF/Images (Bank Statements)

Output: JSON structure (Income, Expenses, Debt)

Integration Plan: This module will feed structured data directly into the Risk Engine's analysis endpoint.

🗺️ Roadmap
[x] Phase 1: Research & Notebook Prototyping

[x] Phase 2: Core Microservices Development (Risk Engine Complete)

[ ] Phase 3: API Gateway & Service Orchestration

[ ] Phase 4: End-to-End Testing & Deployment