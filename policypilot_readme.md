# PolicyPilot — AI Government Document Assistant

**PolicyPilot** is an AI-powered platform that helps users understand government policies, compliance, and eligibility by uploading PDFs and answering queries instantly.

**Tech Stack:** TypeScript, React, Vite, TailwindCSS, Node.js, Express, Supabase, OpenAI API

---

## Features

- **AI-Powered Policy Analysis** – Instantly analyze government PDFs and get precise answers using OpenAI.
- **Document Upload** – Users can upload PDFs, forms, or policies to extract actionable insights.
- **Authentication** – Secure login and registration via Supabase.
- **Database** – Supabase stores users, uploaded documents, query history, and subscriptions.
- **Frontend** – Responsive UI built with TypeScript, Vite, TailwindCSS.
- **Backend API** – Node.js + Express handles AI queries, authentication, and database operations.
- **Subscription Management** – Stripe integration for paid plan upgrades and payments.
- **Continuous Integration (CI)** – Automated tests and build workflows using GitHub Actions.
- **Deployment Ready** – Frontend on Vercel, backend on Render with Supabase integration.

---

## Tech Stack

- **Runtime:** Node.js + Express.js
- **Language:** TypeScript
- **Frontend:** Vite + React + Tailwind CSS
- **Database & Auth:** Supabase (Authentication, Storage, Database)
- **AI Service:** OpenAI API (Document understanding & Q&A)
- **HTTP Client:** Axios / Fetch API
- **CI/CD:** GitHub Actions
- **Hosting:** Vercel (Frontend), Render (Backend)

---

## Quick Start

### Prerequisites

- Node.js 16+
- Supabase project (for Authentication, Database, and Storage)
- OpenAI API key
- Stripe account (optional, for subscriptions)

### Installations

```bash
# Clone the repository
git clone https://github.com/yourusername/policypilot.git

# Backend dependencies
cd backend && npm install

# Frontend dependencies
cd ../frontend && npm install
```

### Environment Setup

```bash
# Copy env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Update `.env` with your configuration:
- Supabase URL and API Key
- OpenAI API Key
- Stripe API Key (optional)

### Development

```bash
# Run backend
cd backend && npm run dev

# Run frontend
cd frontend && npm run dev
```

Visit: http://localhost:5173

### Production Build

```bash
npm run build
npm start
```

---

## Repository Structure

```
/policypilot
├── /frontend
│   ├── /src
│   │   ├── /components      # UI Components (Hero, Footer, DemoSection)
│   │   ├── /pages           # App pages (Home, Dashboard, Upload)
│   │   ├── /hooks           # Custom React hooks (useAuth, useDocumentQuery)
│   │   ├── /lib             # Config files (Supabase, API clients, constants)
│   │   ├── /styles          # Global and component styles
│   │   ├── App.tsx          # Main routing setup
│   │   └── main.tsx         # React entry point
│   ├── tailwind.config.ts   # Tailwind CSS configuration
│   └── package.json         # Frontend dependencies & scripts
│
├── /backend
│   ├── /src
│   │   ├── /routes          # API routes (auth, document, query)
│   │   ├── server.ts        # Main Express server entry
│   │   └── config/          # Env and DB configuration
│   └── package.json         # Backend dependencies & scripts
│
└── README.md
```

---

## Architecture Overview

### Frontend
- TypeScript + React + Vite + TailwindCSS
- Connects to Supabase for authentication & storage
- Communicates with backend for AI-powered queries

### Backend
- Node.js + Express
- Handles authentication, document processing, and AI queries
- Uses LangChain + OpenAI API for PDF understanding & question answering

### Supabase Tables

| Table         | Purpose                                |
|---------------|----------------------------------------|
| users         | Stores user accounts                   |
| documents     | Stores uploaded PDFs                   |
| queries       | Stores query history per document      |
| subscriptions | Tracks paid plans and status           |

---

## Example API Endpoints

### Auth Routes

| Endpoint            | Method | Description        |
|--------------------|--------|------------------|
| /api/auth/signup    | POST   | Register new user |
| /api/auth/login     | POST   | Log in user       |

### Document & Query Routes

| Endpoint                 | Method | Description                          |
|---------------------------|--------|--------------------------------------|
| /api/document/upload      | POST   | Upload PDF                           |
| /api/document/query       | POST   | Ask AI questions on uploaded PDF    |

**Example Request:**

```json
POST /api/document/query
{
  "documentId": "abc123",
  "question": "What are the eligibility criteria for this scheme?"
}
```

**Example Response:**

```json
{
  "answer": "The eligibility criteria for this scheme are..."
}
```

---

## Authentication (Supabase)

```ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);
```

---

## Environment Variables

| Variable              | Description                           |
|-----------------------|---------------------------------------|
| VITE_SUPABASE_URL      | Supabase project URL                  |
| VITE_SUPABASE_KEY      | Supabase API key                      |
| OPENAI_API_KEY         | OpenAI API key for AI generation      |
| PORT                   | Backend server port (default: 5000)  |

---

## Testing

- Vitest/Jest for frontend unit tests
- Supertest for backend API tests

```bash
npm run test
```

---

## Continuous Integration (CI)

- GitHub Actions runs tests automatically on every push/pull request.
- Ensures main branch stays stable and production-ready.

**Example Workflow:**

```yaml
name: PolicyPilot CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: |
          cd backend && npm ci && npm run test
          cd ../frontend && npm ci && npm run build
```

---

## Deployment

| Component | Platform  | Notes                           |
|-----------|-----------|--------------------------------|
| Frontend  | Vercel    | Add env variables              |
| Backend   | Render    | Add Supabase & OpenAI keys     |
| Database  | Supabase  | Auth + Storage + Data           |

---

## Contributing

- Fork the repository
- Create a feature branch
- Follow code style and lint rules (`npm run lint`)
- Write tests (`npm run test`)
- Submit PR with clear description and screenshots

---

## License

This project is licensed under the **MIT License** — see the LICENSE file for details.

