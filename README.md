# Personal Accountant AI (CashMint)

An AI personal accountant for everyday financial health. This project was built using a Next.js (TypeScript) frontend and a FastAPI (Python) backend to ensure robust, deterministic financial math alongside a secure, AI-powered inference layer.

## Architecture

- **Frontend:** Next.js (App Router), React, TypeScript. Styled with vanilla CSS.
- **Backend:** Python FastAPI.
- **Database:** PostgreSQL.
- **AI Integration:** LangChain / Pydantic schemas interacting with LLM APIs strictly through a PII-scrubbed context.

## Setup Instructions

### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 2. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 3. Environment Variables
Create a `.env` inside `backend/`:
```env
OPENAI_API_KEY=your_key_here
DATABASE_URL=postgresql://user:password@localhost/cashmint
```

### 4. Running Backend
```bash
cd backend
source venv/bin/activate
uvicorn app.api.main:app --reload
```

## Privacy & Sanitization
The core value proposition relies heavily on a `SanitizationService` in the backend. Before any transaction or balance data hits an external LLM, all exact account names, addresses, and user identifiers are stripped and replaced with deterministic hash IDs to protect consumer privacy.