# 👋 Hi, I'm Surendra Kumar

### Backend Engineer | Forward Deployed Engineer | AI Engineer | Software Engineer

I build reliable backend systems and practical AI-powered applications, with a focus on system reliability, financial accuracy, intelligent automation, and production-ready engineering.

<p align="center">
  <a href="https://www.linkedin.com/in/surendra571/">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn" />
  </a>
  <a href="https://github.com/Surendra571">
    <img src="https://img.shields.io/badge/GitHub-Surendra571-171414?style=for-the-badge&logo=github" alt="GitHub" />
  </a>
  <a href="mailto:ksurendraa1.4@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

---

## 🌐 About This Portfolio

This is my personal developer portfolio built with **Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and Lucide Icons**, featuring a warm editorial design system, interactive 3D perspective cards, Mermaid architecture diagrams, downloadable PDF resume, and six full-length engineering case studies.

### Engineering Philosophy

> Let AI handle intelligence. Let deterministic code protect correctness.

I'm based in **Bengaluru, India** and interested in opportunities across **Backend Engineering**, **Forward Deployed Engineering (FDE)**, **AI Engineering**, and **Software Engineering**.

---

## 🏆 Featured Projects (Case Studies)

### 🛡️ 1. OrderShield AI — Order Risk Detection & Integration Reliability

**Multi-tenant e-commerce order reliability control plane.**

- Explainable `0–100` order-risk scoring with itemized `RiskIndicator` weights and analyst review.
- Customer and address verification with expiring confirmation workflows.
- Payment monitoring and recovery (`UNKNOWN` timeout handling and reconciliation).
- Delivery tracking and Return-to-Origin (RTO) prevention workflows.
- HMAC-SHA256 webhook verification, transactional outbox, exponential backoff retries, Dead-Letter Queue (DLQ) replay, and provider circuit breakers.

**Tech:** Python 3.12 · Django 5.1 · DRF · React 18 · TypeScript · PostgreSQL 16 · Redis 7 · Celery 5.4 · Docker

[GitHub Repository](https://github.com/Surendra571/ordershield-ai)

---

### 💳 2. FinBridge — AI-Assisted Bank Reconciliation

**AI-powered bank-to-ledger reconciliation platform.**

- Ingests CSV/PDF bank statements and ERP general-ledger journal batches.
- Deterministic transaction matching paired with LangGraph + OpenAI ambiguity hypotheses.
- Double-entry balance validation (`sum(Debits) == sum(Credits)`) with fixed-point arithmetic.
- Maker-checker approval workflow enforcing segregation of duties.
- Multi-tenant isolation and append-only SHA-256 hash-chained audit trail.

**Tech:** Python 3.12 · FastAPI · React 18 · TypeScript · PostgreSQL 16 · LangGraph · OpenAI · Docker

[GitHub Repository](https://github.com/Surendra571/FinBridge)

---

### 🚚 3. CargoPulse — B2B Logistics Accountability Platform

**Accountable B2B shipment, pickup commitment, and recovery platform.**

- Automated missed-pickup detection via `PickupCommitment` deadline scans.
- Structured exception management (`acknowledge`, `assign`, `escalate`, `resolve`, `close`).
- Ranked replacement carrier recommendations with operations manager approval.
- Digital Proof of Delivery (e-POD) upload/verification and freight invoice reconciliation.
- HMAC webhook ingestion, transactional outbox, exponential-backoff retries, and DLQ replay.
- 120 backend `pytest` tests and 4 frontend `vitest` tests.

**Tech:** Python 3.12 · FastAPI · React 18 · TypeScript · PostgreSQL 16 · Celery · Docker

[GitHub Repository](https://github.com/Surendra571/Cargopulse)

---

### 🔧 4. FieldOps AI — Voice & Chat Field-Service Agent Platform

**Autonomous intake, schema-validated work orders, and conflict-free scheduling.**

- Voice and chat request intake with prompt-injection defense and explicit customer confirmation gates.
- Multi-factor technician ranking (skills, 2dsphere GPS proximity, ratings, shifts).
- Atomic 10-minute appointment slot holds, optimistic locking (`lock_version`), and SHA-256 idempotency.
- Transactional outbox notifications, JWT RBAC, and HMAC-verified webhooks.
- 59 automated tests passing.

**Tech:** Python 3.12 · FastAPI · MongoDB · Redis · Celery · React 18 · TypeScript · Scikit-learn · Docker

[GitHub Repository](https://github.com/Surendra571/fieldops-ai)

---

### 🎤 5. MeetMind AI — AI Meeting Intelligence Platform

**Multi-modal meeting transcription, diarization, and tenant-scoped RAG.**

- Live WebSocket audio streaming with speaker identification and sequence deduplication.
- 6-stage asynchronous Celery processing pipeline for recordings up to 500 MB.
- Automated meeting summaries, decisions, and action-item extraction.
- Tenant-scoped `pgvector` semantic search, grounded Q&A, and voice query routing.
- Celery Beat scheduled deadline reminders with daily deduplication (129 tests passing).

**Tech:** Python 3.12 · Django 5.1 · FastAPI · PostgreSQL (pgvector) · Redis · Celery · WebSockets · React 18 · Nginx

[GitHub Repository](https://github.com/Surendra571/MeetMind-AI)

---

### 🎫 6. AI-Powered Real-Time Customer Support Platform

**Confidence-thresholded AI ticket triage, SLA engine, and RAG reply copilot.**

- Multi-dimensional AI ticket classification with `< 0.75` confidence gating (`needs_review`) and offline fallback.
- Dynamic priority-driven SLA timers and least-loaded online agent routing.
- Role-based access control (`Customer`, `Agent`, `Admin`) and immutable audit logs with sensitive-data masking.
- Retrieval-based reply copilot, OpenAPI 3 documentation, and ground-truth Accuracy / Macro F1 evaluation.
- 103 Django backend tests and 12 Vitest frontend tests passing.

**Tech:** Python · Django 5 · DRF · React 19 · PostgreSQL 15 · OpenAI · drf-spectacular · Docker

[GitHub Repository](https://github.com/Surendra571/ai-powered-real-time-customer-support-platform)

---

## 🛠️ Technical Skills

### Backend
Python · Django · FastAPI · Flask · Django REST Framework

### Database
PostgreSQL · MongoDB · Redis · SQLite

### Frontend
React · Next.js · TypeScript · JavaScript · HTML · CSS · Tailwind CSS

### AI / LLM
OpenAI API · Gemini · Claude · LangChain · LangGraph · RAG · Embeddings · Vector Databases · Tool Calling

### Infrastructure & Engineering
Docker · Docker Compose · Celery · Git · GitHub · Vercel · Render · REST APIs · Authentication & Authorization · Async Processing · Concurrency · Testing · System Architecture

---

## 🎓 Education & Certifications

**Master of Business Administration (MBA), Finance**  
St. John's College of Engineering and Technology | 2024–2026

**B.Sc. Computer Science (AI/ML Specialization)**  
Vyshnavi Degree College | 2019–2023

### Certifications

- Oracle OCI 2025 Generative AI Professional
- AWS Cloud Practitioner
- Microsoft Azure AZ-900
- DeepLearning.AI — Generative AI with LLMs
- ChatGPT API Tool Use
- HackerRank — Python, SQL, JavaScript, and Core Java Basics

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run production build
npm run build
npm run start
```

### Routes

- `/` — Editorial Homepage (Hero, Highlights, Filterable Projects, About, Skills, Journey, Contact)
- `/projects` & `/projects/[slug]` — Six complete case studies with Mermaid architecture & workflow diagrams
- `/about` — Background, education, technical journey, and certifications
- `/skills` — Categorized technical stack
- `/blog` & `/blog/[slug]` — Technical notes
- `/contact` — Validated contact form (`/api/contact`) with spam protection

---

## 🤝 Let's Connect

<p align="center">
  <a href="https://github.com/Surendra571">GitHub</a> •
  <a href="https://www.linkedin.com/in/surendra571/">LinkedIn</a> •
  <a href="mailto:ksurendraa1.4@gmail.com">Email</a>
</p>

<p align="center">
  <b>Build. Verify. Ship. Measure. Improve.</b>
</p>
