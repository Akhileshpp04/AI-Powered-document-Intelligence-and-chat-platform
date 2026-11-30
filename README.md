# DocuMind AI — AI-Powered Document Intelligence & Chat Platform

**Module 1 (Foundation & SaaS UI Shell)** establishes the commercial SaaS frontend shell, clearly separated demo data, and modular FastAPI backend architecture ready for PostgreSQL, JWT authentication, Sentence Transformers, ChromaDB, and RAG pipelines in future modules.

## Folder Structure

```text
documind-ai/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app factory, CORS, lifespan logging
│   │   ├── api/routes/health.py # GET / and GET /health endpoints
│   │   ├── core/                # Pydantic settings & structured logging
│   │   ├── models/entities.py   # Planned ORM schemas (Users, Documents, Conversations, etc.)
│   │   ├── schemas/common.py    # Response schemas for / and /health
│   │   ├── services/ai/         # Modular placeholders for RAG pipeline components
│   │   ├── db/                  # Future PostgreSQL/SQLAlchemy integration
│   │   └── utils/               # File validation constants & helpers
│   ├── tests/test_health.py     # Pytest tests for GET / and GET /health
│   ├── Dockerfile
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/          # Reusable UI, layout shell, document & chat views
    │   ├── context/             # ThemeContext (Light/Dark) & WorkspaceContext
    │   ├── data/demoData.js     # Clearly isolated Module 1 demo dataset
    │   ├── pages/               # Overview, Documents, AI Chat, Collections, Activity, Analytics, Settings, Help
    │   └── services/api.js      # Axios client wired to FastAPI / and /health
    └── package.json
```

## Running Locally

### 1. Backend (FastAPI)

```powershell
cd "documind-ai/backend"
.\venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Run tests:

```powershell
.\venv\Scripts\pytest.exe -v
```

### 2. Frontend (React + Vite)

```powershell
cd "documind-ai/frontend"
npm run dev
```
```backend-
.\venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000```