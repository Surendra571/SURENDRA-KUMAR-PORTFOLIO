export type ProjectCategory = "FDE" | "SDE" | "AI Engineering";

export interface ProjectEndpoint {
  method: "GET" | "POST" | "PATCH" | "PUT" | "DELETE" | "WS";
  path: string;
  description: string;
}

export interface ProjectDecision {
  title: string;
  choice: string;
  rationale: string;
}

export interface ProjectWalkthroughScreen {
  title: string;
  route: string;
  description: string;
  highlights: string[];
}

export interface ProjectCaseStudy {
  slug: string;
  order: number;
  name: string;
  title: string;
  tagline: string;
  githubUrl: string;
  categories: ProjectCategory[];
  positioningLabel: string;
  summary: string;
  introduction: string;
  businessProblem: string[];
  whyIBuiltIt: string;
  proposedSolution: string[];
  keyFeatures: {
    title: string;
    detail: string;
  }[];
  workflowSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  architectureMermaid: string;
  workflowMermaid: string;
  databaseArchitecture: {
    engine: string;
    tenancy: string;
    summary: string;
    entities: {
      name: string;
      purpose: string;
    }[];
  };
  apiDesign: {
    style: string;
    summary: string;
    endpoints: ProjectEndpoint[];
  };
  engineeringDecisions: ProjectDecision[];
  technicalChallenges: {
    challenge: string;
    solution: string;
  }[];
  securityAndReliability: string[];
  testingAndValidation: {
    summary: string;
    frameworks: string[];
    highlights: string[];
  };
  techStack: {
    layer: string;
    items: string[];
  }[];
  walkthroughScreens: ProjectWalkthroughScreen[];
  whatILearned: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "ordershield-ai",
    order: 1,
    name: "OrderShield AI",
    title: "AI-Powered E-commerce Order Risk Detection & Integration Reliability Platform",
    tagline: "Explainable order risk scoring, payment recovery, and distributed integration resilience.",
    githubUrl: "https://github.com/Surendra571/ordershield-ai",
    categories: ["FDE", "SDE", "AI Engineering"],
    positioningLabel: "FDE | SDE | AI Engineering",
    summary:
      "Multi-tenant e-commerce order reliability control plane combining explainable 0–100 risk scoring, address verification, UNKNOWN payment recovery, RTO prevention, HMAC-SHA256 webhooks, transactional outbox, DLQ, and circuit breakers.",
    introduction:
      "OrderShield AI is a multi-tenant e-commerce order reliability platform built with Python 3.12, Django 5.1, DRF, React 18, TypeScript, PostgreSQL 16, Redis 7, and Celery 5.4. Rather than acting as a passive CRUD storefront dashboard, it operates as an operational control plane covering the entire order lifecycle from risk assessment and address confirmation to payment reconciliation, shipment tracking, and third-party provider resilience.",
    businessProblem: [
      "Merchants lose margin to suspicious Cash-on-Delivery (COD) orders, velocity spikes, and repeated Return-to-Origin (RTO) failures.",
      "Incomplete or unverified customer addresses cause failed first-attempt deliveries and higher reverse-logistics costs.",
      "Payment gateway timeouts leave transactions in ambiguous states where blind retries risk duplicate charges.",
      "Third-party shipping, messaging, and payment providers experience outages that drop webhooks or stall background jobs without visibility.",
    ],
    whyIBuiltIt:
      "Inspired by real-world e-commerce and payment ecosystem challenges explored through Razorpay's Fix My Itch context (built independently as a portfolio system), I wanted to design a single unified platform where order risk, payment state safety, and integration reliability work together instead of failing in silos.",
    proposedSolution: [
      "Advisory 0–100 risk scoring (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`) backed by itemized `RiskIndicator` records and human-in-the-loop analyst review.",
      "Expiring customer address confirmation workflows before dispatch.",
      "Strict payment state handling where gateway timeouts enter `UNKNOWN` (never `FAILED`) and require pre-retry provider checks or reconciliation.",
      "Transactional Outbox, Celery exponential backoff with random jitter, Dead-Letter Queue (DLQ) manual replay, and per-provider circuit breakers (`CLOSED`, `OPEN`, `HALF_OPEN`).",
    ],
    keyFeatures: [
      {
        title: "Explainable Order-Risk Scoring",
        detail:
          "Scores orders 0–100 using deterministic rule weights (`engine.py`) with itemized `RiskIndicator` rows, analyst investigation notes, and an offline ML experimentation pipeline (`ml_pipeline.py`) that falls back safely to rules.",
      },
      {
        title: "Customer & Address Verification",
        detail:
          "Normalizes delivery addresses (`AddressVerificationRecord`) and issues expiring customer confirmation requests (`CustomerConfirmationRequest`) for high-risk or COD orders.",
      },
      {
        title: "Payment Monitoring & Reconciliation",
        detail:
          "Tracks `Payment`, `PaymentAttempt`, `PaymentEvent`, `Refund`, and `ReconciliationRecord`, enforcing `UNKNOWN` timeout states and idempotent refunds.",
      },
      {
        title: "Delivery Tracking & RTO Management",
        detail:
          "Handles out-of-order carrier webhooks via stage ranks, tracks `DeliveryAttemptRecord` failures, and flags `RTORecord` cases automatically.",
      },
      {
        title: "HMAC-SHA256 Webhook Verification",
        detail:
          "Verifies raw-body HMAC-SHA256 signatures and enforces `(organization, event_id)` deduplication in `WebhookEvent`.",
      },
      {
        title: "Transactional Outbox, Retries, DLQ & Circuit Breakers",
        detail:
          "Stages outbound side effects in `TransactionalOutboxEvent`, retries via Celery with jitter, moves exhausted jobs to `DeadLetterEvent`, and trips `IntegrationProvider` circuit breakers.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Order Ingestion & Idempotency",
        detail: "Merchant or storefront submits an order with `Decimal` financial totals and an idempotency key.",
      },
      {
        step: "02",
        title: "Explainable Risk & Address Check",
        detail: "The risk engine computes a 0–100 score, records `RiskIndicator` factors, and triggers expiring customer confirmation if needed.",
      },
      {
        step: "03",
        title: "Payment State & Reconciliation",
        detail: "Gateway timeouts transition to `UNKNOWN` and schedule pre-retry verification rather than blind re-charging.",
      },
      {
        step: "04",
        title: "Outbox Dispatch & Circuit Breakers",
        detail: "State transitions atomically write `TransactionalOutboxEvent` rows processed by Celery workers protected by provider circuit breakers.",
      },
      {
        step: "05",
        title: "Delivery Tracking & Analytics",
        detail: "Carrier webhooks update shipment milestones, flag repeated delivery failures as RTO, and feed SQL-aggregated analytics.",
      },
    ],
    architectureMermaid: `flowchart TD
  Client["React 18 + TypeScript SPA"] -->|"/api/v1/ + JWT / CSRF"| DRF["Django 5.1 + DRF API"]
  Webhook["Payment & Carrier Webhooks"] -->|"HMAC-SHA256 + Dedup"| DRF
  DRF -->|"ACID Writes + Outbox"| PG[("PostgreSQL 16")]
  DRF -->|"Cache & Broker"| Redis[("Redis 7")]
  Redis --> Celery["Celery 5.4 Workers + Beat"]
  Celery -->|"Circuit Breaker + Jitter"| Providers["External Payment / Carrier / SMS"]
  Celery -->|"Exhausted Retries"| DLQ["DeadLetterEvent Queue"]`,
    workflowMermaid: `sequenceDiagram
  autonumber
  participant Store as Storefront / API
  participant Risk as Risk Engine
  participant Pay as Payment Service
  participant Outbox as Outbox + Celery
  Store->>Risk: Create Order (Idempotency Key)
  Risk-->>Store: Score 0-100 + RiskIndicators
  Store->>Pay: Initiate Payment
  Note over Pay: Timeout -> Status UNKNOWN (never FAILED)
  Pay->>Outbox: Enqueue Pre-Retry Check
  Outbox-->>Pay: Reconciled Status`,
    databaseArchitecture: {
      engine: "PostgreSQL 16 (Docker Compose) / SQLite (local tests)",
      tenancy: "Multi-tenant `TenantScopedModel` base class with `organization` foreign keys and UUID primary keys (`TimeStampedUUIDModel`).",
      summary:
        "Normalized relational schema across 11 Django apps (`accounts`, `stores`, `customers`, `orders`, `risk`, `payments`, `delivery`, `integrations`, `notifications`, `analytics`, `audit`).",
      entities: [
        { name: "Order & OrderItem", purpose: "Multi-item orders with `Decimal` totals, status state machine, and `OrderStatusHistory`." },
        { name: "RiskAssessment & RiskIndicator", purpose: "0–100 score, risk level, itemized weights, and analyst `RiskInvestigationNote`." },
        { name: "Payment & ReconciliationRecord", purpose: "Payment attempts, `UNKNOWN` timeout state tracking, refunds, and resolution outcomes." },
        { name: "Shipment & RTORecord", purpose: "Carrier milestones, delivery attempt counters, and Return-to-Origin records." },
        { name: "TransactionalOutboxEvent & DeadLetterEvent", purpose: "Atomic event staging, retry metadata, and RBAC-gated DLQ replay." },
      ],
    },
    apiDesign: {
      style: "Versioned REST API (`/api/v1/`) with OpenAPI 3 documentation via `drf-spectacular` and SimpleJWT + CSRF auth.",
      summary: "Resource viewsets and action endpoints covering orders, risk review, payments, delivery, integrations, and analytics.",
      endpoints: [
        { method: "POST", path: "/api/v1/orders/", description: "Create idempotent multi-item order and run initial risk scoring." },
        { method: "POST", path: "/api/v1/risk-assessments/{id}/decide/", description: "Record analyst decision (`CONFIRMED_LEGITIMATE`, `MARKED_SUSPICIOUS`, `HOLD_FOR_VERIFICATION`)." },
        { method: "POST", path: "/api/v1/payments/{id}/reconcile/", description: "Resolve `UNKNOWN` payment timeouts safely." },
        { method: "POST", path: "/api/v1/webhooks/ingest/{provider}/", description: "HMAC-SHA256 verified inbound webhook ingestion with deduplication." },
        { method: "POST", path: "/api/v1/dead-letter-events/{id}/replay/", description: "RBAC-gated manual replay of exhausted background events." },
        { method: "GET", path: "/api/v1/analytics/insights/", description: "SQL-aggregated operational metrics and period-over-period comparisons." },
      ],
    },
    engineeringDecisions: [
      {
        title: "Advisory AI vs. Auto-Cancellation",
        choice: "Keep risk scores and statistical insights strictly advisory.",
        rationale: "Prevents false-positive auto-cancellations of legitimate high-value orders without analyst review or customer confirmation.",
      },
      {
        title: "UNKNOWN State for Payment Timeouts",
        choice: "Never mark an unanswered gateway timeout as `FAILED`.",
        rationale: "Forces a pre-retry provider status check or reconciliation record, eliminating accidental double-charging.",
      },
      {
        title: "Rule Baseline + Offline ML Fallback",
        choice: "Use deterministic `engine.py` in production with `ml_pipeline.py` offline evaluation.",
        rationale: "Ensures every risk score has deterministic, human-readable `RiskIndicator` weights even without a trained model artifact.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Out-of-order carrier webhooks",
        solution: "Implemented stage-rank validation on `Shipment` milestones so delayed earlier events never overwrite newer delivery states.",
      },
      {
        challenge: "Preventing cascading failures when external APIs degrade",
        solution: "Built per-provider health state machines (`HEALTHY`, `DEGRADED`, `UNAVAILABLE`, `RECOVERING`) and configurable circuit breakers.",
      },
    ],
    securityAndReliability: [
      "HMAC-SHA256 raw-body webhook signature verification with `(organization, event_id)` deduplication.",
      "SimpleJWT authentication, RBAC membership roles, and immutable `AuditLog` entries.",
      "Dev-only Failure Simulation Center disabled (`403`) when `DEBUG=False` and `ALLOW_FAILURE_SIMULATION=False`.",
      "Prometheus-compatible metrics endpoint and correlation-ID request tracing.",
    ],
    testingAndValidation: {
      summary: "Automated backend and frontend test suites validating state machines, risk scoring, webhook verification, and UI flows.",
      frameworks: ["pytest", "pytest-django", "vitest", "@testing-library/react"],
      highlights: [
        "Unit and integration tests across risk scoring, payment `UNKNOWN` handling, outbox retries, and DLQ replay.",
        "Frontend component tests using Vitest and React Testing Library.",
      ],
    },
    techStack: [
      { layer: "Backend", items: ["Python 3.12", "Django 5.1", "Django REST Framework 3.15", "drf-spectacular", "SimpleJWT"] },
      { layer: "Database & Async", items: ["PostgreSQL 16", "Redis 7", "Celery 5.4", "Celery Beat"] },
      { layer: "Frontend", items: ["React 18", "TypeScript 5.7", "Vite 6", "Tailwind CSS 3.4", "TanStack Query v5", "Recharts"] },
      { layer: "Testing & Infra", items: ["Docker Compose", "pytest", "pytest-django", "Vitest"] },
    ],
    walkthroughScreens: [
      {
        title: "Operations & Risk Control Plane",
        route: "/dashboard & /risk",
        description: "Unified view of order risk distributions, flagged COD orders, itemized `RiskIndicator` weights, and analyst decision actions.",
        highlights: ["0–100 score breakdown", "Analyst investigation notes", "One-click customer confirmation dispatch"],
      },
      {
        title: "Payment Recovery & Reconciliation",
        route: "/payments",
        description: "Highlights `UNKNOWN` timeout transactions awaiting provider status checks or manual reconciliation.",
        highlights: ["Pre-retry verification", "Idempotent refund controls", "Reconciliation audit history"],
      },
      {
        title: "Integration Health & DLQ Console",
        route: "/integrations",
        description: "Live provider circuit-breaker states (`CLOSED`/`OPEN`/`HALF_OPEN`), webhook logs, and Dead-Letter Queue replay.",
        highlights: ["Circuit breaker thresholds", "HMAC webhook inspection", "Audited DLQ replay"],
      },
    ],
    whatILearned: [
      "Designing distributed reliability primitives—idempotency, transactional outbox, jittered retries, and circuit breakers—around real business workflows.",
      "Why separating `UNKNOWN` from `FAILED` in payment systems is critical to prevent duplicate charges.",
      "Structuring multi-tenant Django models cleanly using shared `TenantScopedModel` abstractions.",
    ],
  },
  {
    slug: "finbridge",
    order: 2,
    name: "FinBridge",
    title: "AI-Assisted Bank Reconciliation Platform",
    tagline: "LLM proposes. Python verifies. Finance teams approve exceptions.",
    githubUrl: "https://github.com/Surendra571/FinBridge",
    categories: ["FDE", "AI Engineering"],
    positioningLabel: "FDE | AI Engineering",
    summary:
      "Enterprise-style financial operations and bank-to-ERP reconciliation platform pairing LangGraph + OpenAI ambiguity resolution with deterministic Python cent-parity validation, Maker-Checker dual control, and a SHA-256 hash-chained audit trail.",
    introduction:
      "FinBridge bridges commercial bank clearing feeds (CSV and PDF) with enterprise general ledger exports (NetSuite, SAP S/4HANA, QuickBooks). It is built around a strict separation of duties: probabilistic AI models generate matching hypotheses for truncated or messy bank descriptors, an unprivileged deterministic Python core enforces exact cent-level math and double-entry invariants, and finance controllers approve exceptions via a Maker-Checker workflow.",
    businessProblem: [
      "Bank clearing feeds truncate descriptions to 30–40 characters and inject intermediary codes, causing exact-string lookups to fail on many records.",
      "Settlement delays (1–3 business days) and wire fees or FX spreads create amount and date drift between bank lines and ERP invoices.",
      "Purely autonomous LLM agents are unsafe in accounting: even a 1% error rate corrupts general ledger balances and fails SOX 404 / SOC 2 audits.",
    ],
    whyIBuiltIt:
      "Combining my MBA in Finance with Python backend engineering, I wanted to build a financial system that uses AI where it excels—semantic ambiguity resolution—while guaranteeing mathematical correctness and auditability through deterministic code.",
    proposedSolution: [
      "Multi-source bank statement (CSV/PDF) and ERP ledger ingestion with double-entry balance validation (`sum(Debits) == sum(Credits)`).",
      "Deterministic rule-based candidate matching across amount parity, direction matching, date windows, and reference keys.",
      "Unprivileged LangGraph + OpenAI hypothesis generation for ambiguous pairs with confidence scores (`0.0–1.0`) and plain-English reasoning.",
      "5-gate deterministic Python validator, Maker-Checker human review queue, and append-only SHA-256 hash-chained audit trail.",
    ],
    keyFeatures: [
      {
        title: "Bank Statement & ERP Ledger Ingestion",
        detail: "Parses multi-format CSV and PDF bank feeds alongside ERP journal batches across USD, EUR, and INR.",
      },
      {
        title: "Deterministic & LLM-Assisted Matching",
        detail: "Runs sub-second exact matching first, then invokes LangGraph + OpenAI to propose structured hypotheses for ambiguous descriptors.",
      },
      {
        title: "Double-Entry Balance Validation",
        detail: "Enforces `sum(Debits) == sum(Credits)`, currency isolation, sign/direction parity, and zero floating-point arithmetic.",
      },
      {
        title: "Maker-Checker Approval Workflow",
        detail: "3-panel side-by-side review workspace enforcing segregation of duties on variance adjustments and high-value exceptions.",
      },
      {
        title: "Multi-Tenant Isolation & RBAC",
        detail: "Organization-scoped data boundaries via `Organization` and `OrganizationMembership` dependencies.",
      },
      {
        title: "SHA-256 Hash-Chained Audit Trail",
        detail: "Links `AuditEvent` records via cryptographic block hashes and exposes `AuditIntegrityCheck` verification.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Ingest & Normalize Feeds",
        detail: "Upload bank CSV/PDF statements and ERP journal batches; normalize dates, counterparty strings, and signs.",
      },
      {
        step: "02",
        title: "Deterministic Candidate Matching",
        detail: "Match exact amounts, directions, date windows, and reference keys deterministically.",
      },
      {
        step: "03",
        title: "LangGraph Ambiguity Proposals",
        detail: "Unmatched pairs are evaluated by LangGraph + OpenAI to produce ranked hypotheses with confidence scores and rationale.",
      },
      {
        step: "04",
        title: "Python Gatekeeper Validation",
        detail: "Deterministic Python checks currency isolation, direction parity, cent tolerance, duplicate prevention, and period locks.",
      },
      {
        step: "05",
        title: "Maker-Checker & SHA-256 Audit",
        detail: "Controllers approve or reject exceptions in the review queue; every decision appends to the SHA-256 audit chain.",
      },
    ],
    architectureMermaid: `flowchart TD
  UI["React 18 + TypeScript SPA"] -->|"/api/v1/ REST"| API["FastAPI Python 3.12"]
  API --> Auth["Auth + Multi-Tenant + Rate Limit"]
  Auth --> Ingest["Bank CSV/PDF & ERP Ledger Ingestion"]
  Auth --> Engine["Deterministic Matching Core"]
  Engine -->|"Ambiguous Pairs Only"| AI["LangGraph + OpenAI Hypothesis Engine"]
  AI -->|"Unprivileged Proposal"| Gate["5-Rule Python Validator"]
  Gate --> Review["Maker-Checker Review Queue"]
  Review -->|"Append-Only Hash Chain"| PG[("PostgreSQL 16")]`,
    workflowMermaid: `sequenceDiagram
  autonumber
  participant Bank as Bank & ERP Feeds
  participant Core as Deterministic Core
  participant LLM as LangGraph + OpenAI
  participant Ctrl as Finance Controller
  Bank->>Core: Ingest Transactions & Validate Debits==Credits
  Core->>LLM: Send Unmatched Ambiguous Pairs
  LLM-->>Core: Hypothesis + Confidence + Reasoning (Read-Only)
  Core->>Ctrl: Queue Exceptions for Maker-Checker Review
  Ctrl-->>Core: Approve / Reject -> SHA-256 AuditEvent`,
    databaseArchitecture: {
      engine: "PostgreSQL 16 with Alembic migrations",
      tenancy: "Organization-scoped multi-tenancy (`Organization`, `OrganizationMembership`) enforced via FastAPI dependencies.",
      summary: "Structured across financial, reconciliation, review, integration, and cryptographic audit models.",
      entities: [
        { name: "BankAccount, BankStatement & BankTransaction", purpose: "Normalized bank clearing lines with fixed-point numeric amounts." },
        { name: "LedgerBatch & LedgerEntry", purpose: "ERP journal entries validated for double-entry debit/credit balance." },
        { name: "ReconciliationRun, MatchCandidate & ReconciliationMatch", purpose: "Run execution state, deterministic/AI candidates, and validated matches." },
        { name: "ManualReviewItem, ReviewNote & AdjustmentProposal", purpose: "Maker-checker exception queue and variance adjustments." },
        { name: "AuditEvent & AuditIntegrityCheck", purpose: "Tamper-evident SHA-256 hash-chained audit log and chain verifier." },
      ],
    },
    apiDesign: {
      style: "FastAPI `/api/v1/` with Pydantic schemas, rate limiting, and correlation IDs.",
      summary: "Endpoints for statements, ledger batches, reconciliation runs, AI hypotheses, maker-checker reviews, reports, and audit verification.",
      endpoints: [
        { method: "POST", path: "/api/v1/statements/upload", description: "Ingest and parse CSV or PDF bank statements." },
        { method: "POST", path: "/api/v1/ledger/batches", description: "Ingest ERP journal entries with double-entry validation." },
        { method: "POST", path: "/api/v1/reconciliation/runs", description: "Execute deterministic matching and candidate generation." },
        { method: "POST", path: "/api/v1/ai-reconciliation/propose", description: "Generate unprivileged LangGraph + OpenAI match hypotheses." },
        { method: "POST", path: "/api/v1/reviews/{id}/approve", description: "Maker-checker approval or rejection of variance adjustments." },
        { method: "GET", path: "/api/v1/audit/verify-chain", description: "Verify SHA-256 hash-chain integrity across audit events." },
      ],
    },
    engineeringDecisions: [
      {
        title: "Unprivileged AI Architecture",
        choice: "AI confidence scores never authorize a financial match or GL write.",
        rationale: "Guarantees that probabilistic LLM outputs only prioritize human review, never bypass accounting invariants.",
      },
      {
        title: "Fixed-Point Decimal Math",
        choice: "Ban floating-point arithmetic in financial calculations.",
        rationale: "Prevents binary rounding drift on cent-level reconciliation tolerances.",
      },
      {
        title: "SHA-256 Hash-Chained Audit Trail",
        choice: "Chain each `AuditEvent` hash to the previous record.",
        rationale: "Provides tamper-evident verification for external SOX/SOC 2 style audit checks.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Fee and FX spread discrepancies between bank and ERP lines",
        solution: "Built structured `AdjustmentProposal` workflows with maker-checker dual control to account for bank wire fees without silently mutating balances.",
      },
      {
        challenge: "Preventing duplicate reconciliation of the same transaction",
        solution: "Enforced deterministic gatekeeper rules and database-level uniqueness checks before committing `ReconciliationMatch` rows.",
      },
    ],
    securityAndReliability: [
      "Multi-tenant organization isolation and RBAC membership checks on every endpoint.",
      "Session & token authentication with rate limiting and correlation ID logging.",
      "Integration reliability simulator (`IdempotencyRecord`, `RetryAttempt`) for testing bank timeout retries.",
      "Tamper-evident SHA-256 audit chain with on-demand integrity verification.",
    ],
    testingAndValidation: {
      summary: "Automated pytest suite covering matching invariants, double-entry validation, AI fallback behavior, and hash-chain integrity.",
      frameworks: ["pytest", "FastAPI TestClient", "Alembic"],
      highlights: [
        "100+ automated tests verifying financial parity, currency isolation, and maker-checker permissions.",
      ],
    },
    techStack: [
      { layer: "Backend", items: ["Python 3.12", "FastAPI 0.115", "SQLAlchemy", "Alembic", "Pydantic"] },
      { layer: "AI & Orchestration", items: ["LangGraph", "OpenAI API"] },
      { layer: "Database", items: ["PostgreSQL 16"] },
      { layer: "Frontend & Infra", items: ["React 18.3", "TypeScript 5.5", "Vite 5.4", "Tailwind CSS 3.4", "Docker", "Vercel", "Render"] },
    ],
    walkthroughScreens: [
      {
        title: "3-Panel Maker-Checker Review Queue",
        route: "/reviews",
        description: "Side-by-side comparison of bank statement lines, ERP ledger entries, AI reasoning, and controller approval actions.",
        highlights: ["Confidence & rationale display", "Variance adjustment proposals", "Segregation of duties"],
      },
      {
        title: "Reconciliation & Multi-Currency Analytics",
        route: "/dashboard & /reports",
        description: "Daily/monthly reconciliation velocity, unmatched aging summaries, and printable audit report exports.",
        highlights: ["USD / EUR / INR rollups", "Unmatched aging", "PDF/CSV audit export"],
      },
      {
        title: "Cryptographic Audit Integrity Center",
        route: "/audit",
        description: "Inspects append-only `AuditEvent` records and runs live SHA-256 chain verification.",
        highlights: ["Block hash lineage", "One-click chain verification"],
      },
    ],
    whatILearned: [
      "How to pair probabilistic LLMs with strict deterministic verification gates in high-stakes financial domains.",
      "Implementing double-entry accounting invariants and tamper-evident SHA-256 audit chains in PostgreSQL.",
      "Designing Maker-Checker workflows that give controllers clear evidence for every exception.",
    ],
  },
  {
    slug: "cargopulse",
    order: 3,
    name: "CargoPulse",
    title: "B2B Logistics Accountability Platform",
    tagline: "Every Shipment. Every Commitment. Every Update. Accountable.",
    githubUrl: "https://github.com/Surendra571/Cargopulse",
    categories: ["FDE"],
    positioningLabel: "FDE | Integration Engineering",
    summary:
      "Multi-tenant B2B logistics accountability platform modeling outbound shipments as an accountable state machine—featuring missed-pickup detection, ranked replacement carriers, manager-approved recovery, e-POD, freight reconciliation, and DLQ replay.",
    introduction:
      "CargoPulse is built for manufacturers and industrial shippers who lose time and margin between dispatch planning and physical truck arrival. Built with Python 3.12, FastAPI, PostgreSQL 16, Celery, and React 18, it replaces ad-hoc phone calls and spreadsheets with formal `PickupCommitment` deadlines, automated missed-pickup detection, ranked replacement carrier recovery, digital Proof of Delivery (e-POD), and freight invoice reconciliation.",
    businessProblem: [
      "Transporters accept bookings but occasionally miss committed pickup windows without timely alerts.",
      "Dispatchers coordinate over phone calls and WhatsApp, leaving no audit trail of who accepted a commitment or missed a deadline.",
      "When a carrier fails, teams scramble manually to find backup transporters and re-key bookings under dock pressure.",
      "Delivery evidence (e-POD) and freight invoice discrepancies are scattered across emails and spreadsheets.",
    ],
    whyIBuiltIt:
      "Inspired by B2B logistics pain points explored in Razorpay's Fix My Itch context (built independently), I wanted to model logistics execution as an accountable state machine where every commitment is measurable, traceable, and recoverable.",
    proposedSolution: [
      "Formal `PickupCommitment` records with scheduled deadlines and automated overdue scanning (`POST /api/v1/pickup-monitoring/scan`).",
      "Automatic `ExceptionRecord` and `RecoveryCase` creation when commitments are missed.",
      "Deterministic replacement carrier ranking based on eligibility, historical reliability, lane fit, and capacity—gated by operations manager approval.",
      "Digital Proof of Delivery (e-POD) upload & verification, line-item freight reconciliation, HMAC webhooks, transactional outbox, and DLQ replay.",
    ],
    keyFeatures: [
      {
        title: "Missed Pickup Detection & Accountability",
        detail: "Monitors `PickupCommitment` deadlines (`COMMITTED`, `STARTED`, `MISSED`, `COMPLETED`) and flags overdue unconfirmed pickups.",
      },
      {
        title: "Replacement Carrier Ranking & Manager Approval",
        detail: "Ranks eligible backup transporters in `RecoveryCase` and requires explicit manager approval before issuing a replacement booking.",
      },
      {
        title: "Exception Management Lifecycle",
        detail: "Structured triage (`acknowledge`, `assign`, `escalate`, `resolve`, `close`) with severity and SLA tracking.",
      },
      {
        title: "Webhook Ingestion, Outbox, Retries & DLQ Replay",
        detail: "Normalizes external adapters (`erp`, `samsara`, `intangles`, `generic`), validates HMAC signatures, retries with exponential backoff, and supports DLQ replay.",
      },
      {
        title: "Digital Proof of Delivery (e-POD)",
        detail: "Multipart upload of signed/photo e-POD evidence, mandatory checks, verification review, and discrepancy logging.",
      },
      {
        title: "Freight Reconciliation & AI Coordinator",
        detail: "Line-item freight invoice evaluation, dispute closeout, and a deterministic tool-backed AI Logistics Coordinator with approval-gated actions.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Shipment & Transporter Matching",
        detail: "Ops creates a shipment; CargoPulse scores eligible transporters and sends a booking request.",
      },
      {
        step: "02",
        title: "Commitment Recorded",
        detail: "Transporter accepts, creating an accountable `PickupCommitment` with a deadline.",
      },
      {
        step: "03",
        title: "Missed Pickup Scan",
        detail: "Deadline expires without arrival/start confirmation; scan creates an `ExceptionRecord` and `RecoveryCase`.",
      },
      {
        step: "04",
        title: "Ranked Recovery & Approval",
        detail: "System ranks replacement carriers; ops manager approves the replacement booking.",
      },
      {
        step: "05",
        title: "e-POD & Freight Reconciliation",
        detail: "Shipment completes with verified e-POD upload and line-item freight invoice reconciliation.",
      },
    ],
    architectureMermaid: `flowchart TD
  Ops["React 18 + TypeScript Ops Portal"] -->|"/api/v1/ JWT + CSRF"| API["FastAPI Backend"]
  Ext["Carrier / Telematics / ERP Webhooks"] -->|"HMAC + Adapter Normalization"| API
  API --> Services["Matching, Pickup Monitor, Recovery, e-POD, Recon"]
  Services -->|"Alembic 28+ Models"| PG[("PostgreSQL 16")]
  Services -->|"Outbox Events"| Celery["Celery Workers"]
  Celery -->|"Backoff + DLQ"| ExtOut["Outbound Notifications & Webhooks"]`,
    workflowMermaid: `sequenceDiagram
  autonumber
  participant Ops as Operations Manager
  participant CP as CargoPulse
  participant TA as Transporter A
  participant TC as Transporter C
  Ops->>CP: Create Shipment (10:00 AM Pickup)
  TA-->>CP: Accept -> PickupCommitment (COMMITTED)
  Note over CP,TA: Deadline expires without arrival/start
  CP->>CP: Scan flags MISSED -> ExceptionRecord + RecoveryCase
  CP-->>Ops: Recommend Ranked Replacement (Transporter C)
  Ops->>CP: Approve Replacement Booking
  CP->>TC: Assign Replacement & Log Audit Trail`,
    databaseArchitecture: {
      engine: "PostgreSQL 16+ with Alembic (11+ versioned migrations, 28+ models)",
      tenancy: "Multi-tenant `Organization` isolation with custom RBAC (`Permission`, `Role`, `UserRole`, `RolePermission`) and `SoftDeleteMixin`.",
      summary: "Comprehensive logistics schema covering shipments, fleet, commitments, exceptions, recovery, e-POD, integrations, and freight reconciliation.",
      entities: [
        { name: "Shipment, Booking & PickupCommitment", purpose: "End-to-end shipment state machine and timestamped carrier commitments." },
        { name: "ExceptionRecord & RecoveryCase", purpose: "SLA-tracked operational exceptions and manager-approved carrier recovery." },
        { name: "ShipmentEvent & AuditLog", purpose: "Append-only milestone timeline and immutable audit records." },
        { name: "POD & Discrepancy", purpose: "Digital Proof of Delivery files, verification status, and shortage/damage logs." },
        { name: "IntegrationConnection & Outbox", purpose: "External adapter configs, HMAC webhook logs, retries, and DLQ state." },
      ],
    },
    apiDesign: {
      style: "FastAPI `/api/v1/` with dual-token JWT + HttpOnly refresh cookie + double-submit CSRF protection.",
      summary: "19 modular endpoint groups covering shipments, transporters, matching, pickup monitoring, exceptions, e-POD, reconciliation, and integrations.",
      endpoints: [
        { method: "POST", path: "/api/v1/pickup-monitoring/scan", description: "Scan active commitments and flag overdue unconfirmed pickups as `MISSED`." },
        { method: "POST", path: "/api/v1/pickup-monitoring/recovery-cases/{case_id}/approve", description: "Manager-approved replacement carrier booking creation." },
        { method: "POST", path: "/api/v1/exceptions/{id}/escalate", description: "Escalate exception severity and notify operations leads." },
        { method: "POST", path: "/api/v1/pod/{shipment_id}/upload", description: "Multipart upload and validation of digital Proof of Delivery." },
        { method: "POST", path: "/api/v1/integrations/webhooks/{provider}", description: "HMAC-verified inbound telematics/ERP webhook ingestion." },
        { method: "POST", path: "/api/v1/reconciliation/invoices/{id}/close", description: "Finalize freight line-item reconciliation and disputes." },
      ],
    },
    engineeringDecisions: [
      {
        title: "Human-Approved Recovery Bookings",
        choice: "Require explicit operations manager approval before dispatching a replacement carrier.",
        rationale: "Spot-freight recovery carries cost and dock-slot implications; automation ranks options while humans authorize spend.",
      },
      {
        title: "Commitment-Based Detection",
        choice: "Detect missed pickups from explicit commitment deadlines and arrival/start confirmations or telemetry.",
        rationale: "Avoids false claims about passive GPS geofencing while remaining reliable across carriers with varying telematics.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Normalizing heterogeneous carrier and telematics webhooks",
        solution: "Implemented an adapter normalization layer (`erp`, `samsara`, `intangles`, `generic`) behind HMAC validation and deduplication.",
      },
      {
        challenge: "Recovering hung background integration events",
        solution: "Added hung-event recovery alongside exponential backoff retries and manual DLQ replay.",
      },
    ],
    securityAndReliability: [
      "Dual-token JWT + HttpOnly refresh cookie + double-submit CSRF protection with fine-grained RBAC.",
      "HMAC-SHA256 webhook verification and secret rotation support on `IntegrationConnection`.",
      "Transactional outbox with exponential backoff, hung-event recovery, and DLQ replay.",
      "Immutable `audit_logs` and append-only `shipment_events` timeline.",
    ],
    testingAndValidation: {
      summary: "Verified backend and frontend test suites documented in the repository.",
      frameworks: ["pytest", "Vitest", "Alembic"],
      highlights: [
        "120 passed backend `pytest` tests covering state machines, pickup scans, recovery approvals, e-POD, and integrations.",
        "4 passed frontend `vitest` tests.",
      ],
    },
    techStack: [
      { layer: "Backend", items: ["Python 3.12", "FastAPI 0.111+", "SQLAlchemy", "Alembic", "Celery"] },
      { layer: "Database", items: ["PostgreSQL 16+"] },
      { layer: "Frontend", items: ["React 18.3", "TypeScript", "Vite", "Tailwind CSS"] },
      { layer: "Testing & Infra", items: ["Docker Compose", "pytest (120 tests)", "Vitest (4 tests)"] },
    ],
    walkthroughScreens: [
      {
        title: "Operations Dashboard & SLA Gauges",
        route: "/dashboard",
        description: "Real-time KPIs, transporter SLA reliability gauges, failed-pickup queues, and attention tables.",
        highlights: ["SLA compliance gauges", "Failed-pickup queue", "Volume trends"],
      },
      {
        title: "Recovery Center",
        route: "/recovery",
        description: "Surfaces missed commitments alongside ranked replacement carriers for one-click manager approval.",
        highlights: ["Ranked carrier scorecards", "Approval-gated rebooking"],
      },
      {
        title: "e-POD & Freight Reconciliation",
        route: "/reconciliation",
        description: "Review uploaded e-POD evidence, resolve shortage/damage discrepancies, and close freight invoices.",
        highlights: ["Multipart e-POD viewer", "Line-item discrepancy resolution", "CSV export"],
      },
    ],
    whatILearned: [
      "Modeling multi-party operational accountability with formal commitments, exceptions, and recovery cases.",
      "Building adapter normalization and DLQ replay for unreliable third-party logistics integrations.",
      "Structuring a large 28+ model FastAPI + Alembic codebase with clean separation of concerns.",
    ],
  },
  {
    slug: "fieldops-ai",
    order: 4,
    name: "FieldOps AI",
    title: "Voice & Chat Field-Service Agent Platform",
    tagline: "Autonomous intake, schema-validated work orders, geospatial dispatch, and conflict-free booking.",
    githubUrl: "https://github.com/Surendra571/fieldops-ai",
    categories: ["FDE", "SDE", "AI Engineering"],
    positioningLabel: "FDE | SDE | AI Engineering",
    summary:
      "Voice and chat field-service management platform combining LLM conversational intake with prompt-injection defense, multi-factor technician ranking, atomic 10-minute slot holds, optimistic locking, idempotent APIs, and ML duration/no-show prediction.",
    introduction:
      "FieldOps AI solves the chaotic intake and scheduling bottleneck in HVAC, plumbing, electrical, and appliance repair. Built with Python 3.12, FastAPI, MongoDB 7/8, Redis 7.2, Celery, Scikit-learn, and React 18 + TypeScript, it turns unstructured voice/chat requests into schema-validated work orders, ranks technicians across skills, GPS proximity, ratings, and shifts, and prevents double-bookings under concurrent load.",
    businessProblem: [
      "Customer intake via phone or text is unstructured, causing missed diagnostic details and manual re-entry.",
      "Concurrent dispatchers or automated agents booking the same technician slot create double-bookings or stranded holds.",
      "Unconstrained AI agents can be tricked via prompt injection or execute bookings without explicit customer confirmation.",
    ],
    whyIBuiltIt:
      "I wanted to explore how to make conversational voice/chat AI safe for real operational mutations—combining slot-filling telemetry and prompt-injection filtering with strict concurrency primitives like atomic lease holds and optimistic locking.",
    proposedSolution: [
      "Conversational voice/chat intake with live slot-filling completeness scoring and prompt-injection defense.",
      "Deterministic schema validation barrier and explicit `user_confirmed: true` customer confirmation gate before booking.",
      "Multi-factor technician scoring (Skills 40%, Travel 30%, Rating 20%, Shift 10%) backed by MongoDB 2dsphere geospatial indexing.",
      "Atomic 10-minute appointment slot holds, `lock_version` optimistic locking, SHA-256 idempotency keys, and transactional outbox notifications.",
    ],
    keyFeatures: [
      {
        title: "AI Voice & Chat Intake + Prompt-Injection Filtering",
        detail: "Accepts text or Base64 PCM WAV speech, extracts identity/address/symptoms, and blocks adversarial instructions before tool execution.",
      },
      {
        title: "Structured Work-Order State Machine",
        detail: "Enforces `DRAFT -> SUBMITTED -> TRIAGED -> SCHEDULED -> IN_PROGRESS -> COMPLETED` transitions via `WorkOrderStateMachine`.",
      },
      {
        title: "Multi-Factor Technician Ranking",
        detail: "Scores technicians transparently using `DispatchPolicy` weights (40% skills, 30% travel proximity, 20% rating, 10% shift).",
      },
      {
        title: "Atomic 10-Minute Holds & Optimistic Locking",
        detail: "Reserves calendar slots via atomic conditional MongoDB writes (`slot_reservations`) and `lock_version` checks, with background reconciliation of expired holds.",
      },
      {
        title: "Idempotent APIs, Outbox & HMAC Webhooks",
        detail: "SHA-256 request payload hashing prevents duplicate confirmations; outbox workers handle SMS/Email/Calendar sync with retries.",
      },
      {
        title: "ML Duration & No-Show Risk Models",
        detail: "`HistGradientBoostingRegressor` for job duration and `HistGradientBoostingClassifier` for no-show risk with KS feature drift monitoring.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Voice / Chat Intake",
        detail: "Customer describes the issue; prompt-injection filter and slot-filler extract structured fields.",
      },
      {
        step: "02",
        title: "Schema Validation & Work Order",
        detail: "Missing fields trigger clarifying questions; complete drafts create a `SUBMITTED` work order.",
      },
      {
        step: "03",
        title: "Technician Ranking",
        detail: "`DispatchService` scores available technicians by skills, 2dsphere proximity, rating, and shift.",
      },
      {
        step: "04",
        title: "Atomic 10-Minute Slot Hold",
        detail: "A tentative lease reserves the slot in `slot_reservations` so concurrent callers cannot double-book.",
      },
      {
        step: "05",
        title: "Explicit Confirmation & Outbox",
        detail: "Only after `user_confirmed: true` does the appointment confirm and stage SMS/Email/Calendar outbox events.",
      },
    ],
    architectureMermaid: `flowchart TD
  UI["React 18 + TypeScript + Audio Client"] -->|HTTPS REST| API["FastAPI Modular Monolith"]
  API --> MW["Request ID, Rate Limit, JWT RBAC, PII Filter"]
  MW --> Services["Agent, WorkOrder, Dispatch, Appointment, Outbox"]
  Services --> ML["HistGradientBoosting Duration & Risk + KS Drift"]
  Services -->|"Motor Async"| Mongo[("MongoDB 7/8 + 2dsphere")]
  Services --> Redis[("Redis 7.2 / Celery")]
  Redis --> Adapters["Maps, SMS/Email, Calendar, CRM Adapters"]`,
    workflowMermaid: `sequenceDiagram
  autonumber
  participant Cust as Customer (Voice/Chat)
  participant Agent as AgentService + Guardrails
  participant Appt as AppointmentService
  participant DB as MongoDB
  Cust->>Agent: Describe Symptom & Preferred Time
  Agent->>Agent: Prompt-Injection Filter + Schema Check
  Agent->>Appt: Request Tentative Hold
  Appt->>DB: Atomic Conditional Write (10-min Lease)
  Agent-->>Cust: Ask Explicit Confirmation
  Cust->>Agent: user_confirmed: true
  Agent->>Appt: Confirm with lock_version + Idempotency Key`,
    databaseArchitecture: {
      engine: "MongoDB 7.0 / 8.0 (Motor async driver) + Redis 7.2",
      tenancy: "JWT RBAC scoped across customers, dispatchers, technicians, and admins.",
      summary: "Document collections with 2dsphere geospatial indexes, partial unique indexes for slot deduplication, and optimistic `lock_version`.",
      entities: [
        { name: "work_orders", purpose: "Structured service requests with state-machine lifecycle and idempotency metadata." },
        { name: "appointments & slot_reservations", purpose: "Lease-based 10-minute holds and confirmed bookings with `lock_version`." },
        { name: "technicians", purpose: "Skills, certifications, shift windows, ratings, and 2dsphere GPS coordinates." },
        { name: "outbox", purpose: "Staged notification and calendar sync events with retry and DLQ tracking." },
      ],
    },
    apiDesign: {
      style: "FastAPI `/api/v1/` with JWT RBAC, sliding-window rate limiter, and PII/secret redaction middleware.",
      summary: "10 modular routers covering auth, customers, technicians, work orders, appointments, dispatch, integrations, webhooks, agent, and ML.",
      endpoints: [
        { method: "POST", path: "/api/v1/agent/intake", description: "Conversational/voice slot-filling with prompt-injection defense." },
        { method: "POST", path: "/api/v1/work-orders", description: "Create schema-validated work order." },
        { method: "POST", path: "/api/v1/dispatch/rank", description: "Rank eligible technicians with transparent factor scores." },
        { method: "POST", path: "/api/v1/appointments/hold", description: "Acquire atomic 10-minute slot reservation lease." },
        { method: "POST", path: "/api/v1/appointments/confirm", description: "Confirm held slot with `user_confirmed: true` and idempotency key." },
        { method: "POST", path: "/api/v1/webhooks/{provider}", description: "HMAC-verified inbound webhook handler." },
      ],
    },
    engineeringDecisions: [
      {
        title: "Explicit Customer Confirmation Barrier",
        choice: "Require `user_confirmed: true` before any booking mutation.",
        rationale: "Prevents conversational AI misunderstandings from silently committing technician schedules.",
      },
      {
        title: "10-Minute Lease Holds + Background Reconciliation",
        choice: "Use expiring reservation leases instead of long-held database locks.",
        rationale: "Protects slots during voice/chat confirmation while automatically releasing abandoned holds.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Concurrent booking race conditions",
        solution: "Combined atomic conditional MongoDB writes, partial unique indexes, and `lock_version` optimistic concurrency control.",
      },
      {
        challenge: "Prompt injection in customer chat/voice transcripts",
        solution: "Added adversarial instruction filtering and strict Pydantic schema validation before any tool invocation.",
      },
    ],
    securityAndReliability: [
      "JWT authentication and server-side RBAC across customer, technician, and dispatcher roles.",
      "PII and secret redaction filter in middleware logging.",
      "HMAC-verified webhooks and SHA-256 payload idempotency.",
      "Sliding-window rate limiting and `X-Request-ID` correlation tracing.",
    ],
    testingAndValidation: {
      summary: "Verified automated test suite and Ruff code-quality checks.",
      frameworks: ["pytest", "Ruff", "Temporal ML Split Evaluation"],
      highlights: [
        "59/59 passing tests documented in the repository covering concurrency holds, state machines, prompt-injection defense, and ML pipelines.",
      ],
    },
    techStack: [
      { layer: "Backend", items: ["Python 3.12", "FastAPI 0.115+", "Motor", "Celery", "Ruff"] },
      { layer: "Database & Cache", items: ["MongoDB 7.0 / 8.0", "Redis 7.2"] },
      { layer: "ML & AI", items: ["Scikit-learn (HistGradientBoosting)", "Tool Calling", "Speech-to-Speech WAV Pipeline"] },
      { layer: "Frontend & Infra", items: ["React 18", "TypeScript 5.6", "Tailwind CSS", "Docker Compose", "Render"] },
    ],
    walkthroughScreens: [
      {
        title: "Voice & Chat Concierge Intake",
        route: "/intake",
        description: "Interactive customer intake showing live slot-filling completeness and confirmation prompts.",
        highlights: ["Live slot completeness", "Audio WAV support", "Explicit confirmation gate"],
      },
      {
        title: "Dispatch & Technician Ranking Board",
        route: "/dispatch",
        description: "Ranked technician list showing skill, distance, rating, and shift weights alongside ML duration/risk estimates.",
        highlights: ["40/30/20/10 score breakdown", "ML duration bounds", "No-show risk tier"],
      },
      {
        title: "Technician Field Portal",
        route: "/technician",
        description: "Mobile-friendly portal for assigned technicians to update job status and record diagnostic notes.",
        highlights: ["One-tap status transitions", "Diagnostic notes"],
      },
    ],
    whatILearned: [
      "Preventing double-bookings in document databases using lease holds, partial indexes, and optimistic locking.",
      "Designing safe tool-calling boundaries for voice and chat agents with confirmation gates and injection filtering.",
      "Evaluating tabular ML models with temporal splits and KS feature drift monitoring.",
    ],
  },
  {
    slug: "meetmind-ai",
    order: 5,
    name: "MeetMind AI",
    title: "AI Meeting Intelligence Platform",
    tagline: "Streaming transcription, speaker diarization, tenant-scoped RAG, and automated action-item reminders.",
    githubUrl: "https://github.com/Surendra571/MeetMind-AI",
    categories: ["SDE", "AI Engineering"],
    positioningLabel: "SDE | AI Engineering",
    summary:
      "Multi-modal meeting intelligence platform split across a Django transactional plane, a FastAPI AI compute microservice, Celery + Beat workers, PostgreSQL with pgvector, and Nginx WebSocket proxying.",
    introduction:
      "MeetMind AI turns synchronous audio and video meetings into a searchable, accountable knowledge base. Architected as a three-plane system—Django 5.1 for transactional auth/meetings/tasks, FastAPI 0.111 for streaming STT, diarization, vector search, and voice queries, and Celery + Celery Beat for async pipelines and deadline reminders—it supports live WebSocket transcription, batch audio processing up to 500 MB, tenant-scoped RAG Q&A, and a conversational voice assistant.",
    businessProblem: [
      "Architectural decisions and verbal commitments made in meetings are lost as soon as calls end.",
      "Action items assigned informally rarely make it into task trackers with clear owners and due dates.",
      "Generic LLM wrappers hallucinate unsupported facts or risk leaking transcripts across organizational boundaries.",
    ],
    whyIBuiltIt:
      "I wanted to architect a true multi-service system combining Django's relational strengths with a stateless FastAPI AI plane, real-time WebSockets, `pgvector` semantic search, and scheduled background reminders.",
    proposedSolution: [
      "Full-duplex WebSocket live meeting mode (`/meetings/live`) with sequence-deduplicated reconnection and live insight extraction.",
      "6-stage async Celery batch pipeline (Validation → Transcription → Diarization → Alignment → Chunking & Embeddings → Extraction).",
      "Tenant-scoped `pgvector` RAG with speaker-turn-aware chunking, hybrid cosine + lexical reranking, and hallucination rejection fallbacks.",
      "Celery Beat scheduler checking action-item deadlines every 30 minutes with same-day notification deduplication.",
    ],
    keyFeatures: [
      {
        title: "Live Transcription & Speaker Identification",
        detail: "Streams PCM audio chunks over WebSockets behind Nginx, rendering speaker-attributed transcripts and live meeting timers.",
      },
      {
        title: "Asynchronous Processing Pipeline",
        detail: "Processes WAV, MP3, M4A, OGG, WebM, and FLAC files up to 500 MB through 6 tracked Celery `ProcessingJob` stages.",
      },
      {
        title: "Meeting Summaries & Action Items",
        detail: "Extracts `ActionItem`, `Decision`, and `Deadline` records with assignees and relative due dates.",
      },
      {
        title: "Tenant-Scoped Vector Search & Grounded Q&A",
        detail: "Enforces `IsMeetingOwnerOrParticipant` before querying `MeetingEmbedding` (`pgvector`), rejecting queries lacking grounded context.",
      },
      {
        title: "Scheduled Deadline Reminders",
        detail: "Celery Beat evaluates active tasks every 30 minutes (`upcoming`, `due_today`, `overdue`) with daily deduplication.",
      },
      {
        title: "Conversational Voice Assistant",
        detail: "`POST /api/v1/voice/query` runs `Audio -> STT -> Authorized RAG -> Grounded LLM -> TTS` with per-stage latency telemetry.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Live Stream or Audio Upload",
        detail: "Users either stream PCM audio over `/ws/` in Live Mode or upload recordings up to 500 MB.",
      },
      {
        step: "02",
        title: "Multi-Stage Celery Pipeline",
        detail: "Celery orchestrates validation, STT transcription, speaker diarization, alignment, and chunking.",
      },
      {
        step: "03",
        title: "Vector Indexing & Extraction",
        detail: "Speaker-turn chunks are embedded into `pgvector` while decisions, action items, and deadlines are extracted.",
      },
      {
        step: "04",
        title: "Grounded RAG & Voice Q&A",
        detail: "Users ask text or voice questions scoped strictly to authorized meetings with hybrid reranking.",
      },
      {
        step: "05",
        title: "Automated Deadline Reminders",
        detail: "Celery Beat dispatches deduplicated reminders for upcoming and overdue action items.",
      },
    ],
    architectureMermaid: `flowchart TD
  Client["React 18 + Tailwind SPA"] -->|"HTTP / WS"| Nginx["Nginx 1.27 Reverse Proxy"]
  Nginx -->|"/api/ & /admin/"| Django["Django 5.1 + DRF (Auth, Tasks, Meetings)"]
  Nginx -->|"/ws/ & AI Compute"| FastAPI["FastAPI 0.111 (STT, TTS, RAG)"]
  Django --> PG[("PostgreSQL 16 + pgvector")]
  FastAPI --> PG
  Django --> Redis[("Redis 7 AOF")]
  Redis --> Celery["Celery Worker + Celery Beat"]`,
    workflowMermaid: `flowchart LR
  A["Audio Upload (WAV/MP3/M4A)"] --> B["Stage 1: Validation"]
  B --> C["Stage 2: Transcription"]
  C --> D["Stage 3: Diarization"]
  D --> E["Stage 4: Alignment"]
  E --> F["Stage 5: Chunking & Embeddings"]
  F --> G["Stage 6: Analytics & Extraction"]`,
    databaseArchitecture: {
      engine: "PostgreSQL 16 with `pgvector` extension",
      tenancy: "Object-level multi-tenant access via `IsMeetingOwnerOrParticipant` and `MeetingParticipant`.",
      summary: "Relational + vector schema uniting meeting metadata, speaker segments, embeddings, extracted tasks, and reminder state.",
      entities: [
        { name: "Meeting & ProcessingJob", purpose: "Meeting lifecycle and stage-by-stage async pipeline progress." },
        { name: "Transcript & TranscriptSegment", purpose: "Timestamped, speaker-attributed conversational turns." },
        { name: "MeetingEmbedding & MeetingTopic", purpose: "`pgvector` embeddings and extracted topic timelines." },
        { name: "ActionItem, Decision & Deadline", purpose: "Trackable tasks, owners, due dates, and completion status." },
        { name: "Reminder & Notification", purpose: "Periodic Celery Beat evaluations with daily deduplication." },
      ],
    },
    apiDesign: {
      style: "Dual-service HTTP + WebSocket API behind Nginx (`/api/` → Django, `/ws/` & AI compute → FastAPI).",
      summary: "REST endpoints for meetings, tasks, analytics, RAG search, and voice queries alongside full-duplex WebSockets.",
      endpoints: [
        { method: "WS", path: "/ws/meetings/{id}/live", description: "Full-duplex WebSocket streaming PCM audio for live transcription." },
        { method: "POST", path: "/api/v1/meetings/{id}/upload/", description: "Batch audio ingestion (up to 500 MB) triggering Celery pipeline." },
        { method: "POST", path: "/api/v1/rag/query", description: "Tenant-scoped semantic search and grounded Q&A across meetings." },
        { method: "POST", path: "/api/v1/voice/query", description: "End-to-end voice query (`STT -> RAG -> LLM -> TTS`) with `stt_ms`, `retrieval_ms`, `llm_ms`, `tts_ms`." },
        { method: "PATCH", path: "/api/v1/tasks/{id}/", description: "Update, assign, complete, or reopen extracted action items." },
      ],
    },
    engineeringDecisions: [
      {
        title: "Three-Plane Service Split",
        choice: "Separate Django (transactional/auth), FastAPI (AI compute), and Celery (async jobs).",
        rationale: "Keeps heavy audio/vector workloads off the transactional API while leveraging Django's ORM and admin.",
      },
      {
        title: "Swappable Provider Abstractions",
        choice: "Define `STTProvider`, `LLMProvider`, `EmbeddingProvider`, `TTSProvider`, and `VectorStore` interfaces.",
        rationale: "Allows deterministic offline mock engines for testing and seamless swapping between cloud AI providers.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Preventing cross-tenant leakage in cross-meeting RAG queries",
        solution: "Resolved authorized meeting IDs in Django/FastAPI before executing `pgvector` similarity queries.",
      },
      {
        challenge: "WebSocket drops during live meetings",
        solution: "Implemented client reconnection with idempotent sequence deduplication so transcript chunks are never duplicated.",
      },
    ],
    securityAndReliability: [
      "Object-level permission enforcement (`IsMeetingOwnerOrParticipant`) on transcripts, tasks, and RAG queries.",
      "Hallucination rejection returning explicit fallbacks when retrieved context is insufficient.",
      "Redis AOF persistence with authentication and Nginx buffering up to 500 MB.",
      "Daily notification deduplication preventing repeated reminder spam.",
    ],
    testingAndValidation: {
      summary: "Comprehensive automated test suite documented in the repository.",
      frameworks: ["pytest", "Django Test", "Docker Compose"],
      highlights: [
        "129 passed tests (100%) covering audio pipelines, provider abstractions, tenant-scoped RAG, reminders, and WebSocket flows.",
      ],
    },
    techStack: [
      { layer: "Transactional & AI APIs", items: ["Python 3.12", "Django 5.1", "DRF", "FastAPI 0.111", "Gunicorn", "Uvicorn", "HTTPX"] },
      { layer: "Data, Vector & Async", items: ["PostgreSQL 16 (pgvector)", "Redis 7", "Celery 5.3", "Celery Beat", "FFmpeg"] },
      { layer: "Frontend", items: ["React 18.3", "TypeScript 5.6", "Vite 6.0", "Tailwind CSS 3.4", "TanStack Query v5"] },
      { layer: "Gateway & Infra", items: ["Nginx 1.27 Alpine", "Docker Compose v2", "pytest (129 tests)"] },
    ],
    walkthroughScreens: [
      {
        title: "Live Meeting Studio",
        route: "/meetings/live",
        description: "Real-time WebSocket audio streaming, speaker-attributed transcript rendering, timer, and live insights.",
        highlights: ["Streaming STT", "Speaker labels", "Live action items"],
      },
      {
        title: "Grounded Meeting Q&A & Voice Assistant",
        route: "/meetings/:id & /voice",
        description: "Ask questions grounded strictly in meeting transcripts or query via voice with latency instrumentation.",
        highlights: ["Timestamped citations", "Hallucination fallback", "Per-stage latency ms"],
      },
      {
        title: "Action Items & Analytics",
        route: "/tasks & /analytics",
        description: "Manage extracted tasks with automated reminders and inspect speaking distribution and decision metrics.",
        highlights: ["Speaking distribution", "Deadline reminders", "Topic timelines"],
      },
    ],
    whatILearned: [
      "Orchestrating a multi-container stack with Nginx routing HTTP and WebSocket traffic to Django and FastAPI.",
      "Building speaker-turn-aware RAG pipelines with hybrid reranking and strict tenant authorization.",
      "Designing swappable AI provider interfaces so offline tests run deterministically without external API calls.",
    ],
  },
  {
    slug: "ai-customer-support",
    order: 6,
    name: "AI Customer Support Platform",
    title: "AI-Powered Real-Time Customer Support Platform",
    tagline: "Confidence-thresholded triage, SLA engine, least-loaded routing, RAG copilot, and ground-truth AI evaluation.",
    githubUrl: "https://github.com/Surendra571/ai-powered-real-time-customer-support-platform",
    categories: ["SDE", "AI Engineering"],
    positioningLabel: "SDE | AI Engineering",
    summary:
      "AI-native customer support and operations platform built with Django 5 DRF, React 19, PostgreSQL 15, and OpenAI—featuring confidence-gated triage, dynamic SLA timers, least-loaded team routing, RAG reply copilot, RBAC, masked audit logs, and ground-truth F1 evaluation.",
    introduction:
      "This platform combines operational support ticketing with production-minded AI safeguards. Built with Django 5.0.1, Django REST Framework, React 19 + Vite, PostgreSQL 15, and OpenAI, it automates multi-dimensional ticket classification while routing low-confidence predictions (`< 0.75`) to human review, tracking priority-based SLA deadlines, assisting agents with a RAG-grounded reply copilot, and measuring real-world model Accuracy and Macro F1 against human corrections.",
    businessProblem: [
      "Support teams waste time manually categorizing, prioritizing, and routing incoming tickets across specialized queues.",
      "Unchecked AI triage can misroute urgent incidents if low-confidence predictions are acted on blindly.",
      "Agents lack grounded draft replies from internal knowledge bases and precedent tickets, slowing First Response and Resolution SLAs.",
      "Organizations need immutable audit trails that redact sensitive customer secrets and measure actual AI accuracy over time.",
    ],
    whyIBuiltIt:
      "I wanted to build a complete, auditable support platform that goes beyond a basic OpenAI wrapper—incorporating confidence thresholding, SLA countdowns, workload-aware agent routing, sensitive-data masking in audit logs, and ground-truth evaluation.",
    proposedSolution: [
      "Multi-dimensional AI triage extracting category, subcategory, intent, priority, sentiment, urgency (`1–5`), confidence score, and target team.",
      "Confidence gate: predictions below `0.75` automatically flag `needs_review` for human confirmation, with offline heuristic fallback if the LLM is unreachable.",
      "Dynamic `SLAPolicy` countdowns (`CRITICAL` 1h, `HIGH` 4h, `MEDIUM` 24h, `LOW` 48h) and least-loaded online agent assignment.",
      "Retrieval-based reply copilot citing `KnowledgeArticle` docs, 360° case synopsis, RBAC (`Customer`, `Agent`, `Admin`), and ground-truth evaluation metrics.",
    ],
    keyFeatures: [
      {
        title: "AI Ticket Classification & Confidence Triage",
        detail: "Extracts category, priority, sentiment, urgency, and confidence; flags `< 0.75` as `needs_review` and includes injection defense + offline fallback.",
      },
      {
        title: "Dynamic SLA Engine & Least-Loaded Routing",
        detail: "Computes first-response and resolution deadlines by priority and assigns tickets to the least-loaded online agent in the target team.",
      },
      {
        title: "Role-Based Access & Immutable Audit Logs",
        detail: "Isolates `Customer`, `Agent`, and `Admin` views; records before/after JSON diffs while recursively redacting cards, API keys, passwords, and JWTs.",
      },
      {
        title: "Retrieval-Based Reply Copilot & Case Synopsis",
        detail: "Synthesizes cited draft replies from `KnowledgeArticle` embeddings, generates 360° summaries, and finds similar resolved precedent tickets.",
      },
      {
        title: "Ground-Truth AI Quality Evaluation",
        detail: "Computes live Accuracy, Precision, Recall, Macro F1, and Human Override Rates by comparing AI triage predictions to agent corrections.",
      },
      {
        title: "OpenAPI 3 Documentation & Live Sync",
        detail: "Full Swagger UI and ReDoc schema via `drf-spectacular`, paired with real-time live event sync and CSAT tracking.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Ticket Creation & AI Triage",
        detail: "Customer submits a ticket; `ai_triage_service` classifies category, priority, urgency, and confidence (falling back to heuristics if needed).",
      },
      {
        step: "02",
        title: "Confidence Gate & SLA Calculation",
        detail: "Scores `< 0.75` are flagged `needs_review`; `SLAPolicy` sets first-response and resolution deadlines.",
      },
      {
        step: "03",
        title: "Least-Loaded Agent Routing",
        detail: "`assignment_service` routes the ticket to the online agent in the matched team with the fewest active tickets.",
      },
      {
        step: "04",
        title: "RAG Copilot & Resolution",
        detail: "Agent uses the grounded reply copilot, private internal notes, and precedent tickets to resolve and collect CSAT.",
      },
      {
        step: "05",
        title: "Audit & Ground-Truth Evaluation",
        detail: "Every mutation writes a masked `AuditLog`, while `ai_evaluation_service` tracks Accuracy, F1, and override rates.",
      },
    ],
    architectureMermaid: `flowchart TD
  UI["React 19 + Vite SPA"] -->|"HTTP / REST / Live Sync"| DRF["Django 5 + DRF Backend"]
  DRF --> Triage["AI Triage Engine (OpenAI + Heuristic Fallback)"]
  DRF --> SLA["Dynamic SLA Lifecycle & Escalations"]
  DRF --> Route["Least-Loaded Team Routing"]
  DRF --> Copilot["RAG Grounding & Reply Copilot"]
  DRF --> Eval["Ground-Truth AI Eval (Accuracy / Macro F1)"]
  DRF --> Audit["Immutable AuditLog (Sensitive Masking)"]
  DRF --> PG[("PostgreSQL 15 + Compound Indexes")]`,
    workflowMermaid: `sequenceDiagram
  autonumber
  participant Cust as Customer
  participant Triage as AI Triage Service
  participant SLA as SLA & Assignment
  participant Agent as Support Agent
  Cust->>Triage: Submit Ticket
  Triage->>Triage: Classify + Score Confidence
  alt Confidence < 0.75
    Triage-->>Agent: Flag needs_review
  end
  Triage->>SLA: Apply Priority SLA & Route to Least-Loaded Agent
  Agent->>Triage: Override Category/Priority (if needed) -> Eval Metrics`,
    databaseArchitecture: {
      engine: "PostgreSQL 15 with compound indexes",
      tenancy: "Role-based isolation (`Customer`, `Agent`, `Admin`) via `UserProfile` and custom DRF permissions.",
      summary: "Normalized Django ORM schema across tickets, triage records, SLA policies, knowledge articles, notifications, and masked audit logs.",
      entities: [
        { name: "Ticket & TicketMessage", purpose: "Core ticket lifecycle, customer/agent messages, private notes, and CSAT feedback ratings." },
        { name: "TicketTriage", purpose: "AI-predicted category, priority, sentiment, urgency, confidence, and `needs_review` flag." },
        { name: "Team & SLAPolicy", purpose: "Specialized support teams and priority-driven response/resolution time targets." },
        { name: "KnowledgeArticle", purpose: "Published help docs with semantic embeddings for RAG copilot grounding." },
        { name: "AuditLog", purpose: "Immutable before/after JSON diffs with recursive sensitive-field masking." },
      ],
    },
    apiDesign: {
      style: "Django REST Framework with `drf-spectacular` OpenAPI 3 (`/api/docs/`) and throttling.",
      summary: "ViewSets and auth/health endpoints supporting full ticket operations, triage, copilot drafts, notifications, and audit logs.",
      endpoints: [
        { method: "POST", path: "/api/tickets/", description: "Create ticket, run AI triage, attach SLA deadlines, and route to least-loaded agent." },
        { method: "GET", path: "/api/tickets/{id}/", description: "Retrieve ticket details, messages, and triage metadata." },
        { method: "GET", path: "/api/articles/", description: "Search and manage RAG knowledge base articles." },
        { method: "GET", path: "/api/audit-logs/", description: "Inspect masked immutable audit trail (Admin RBAC)." },
        { method: "GET", path: "/api/health/ready/", description: "Readiness probe verifying database connectivity." },
        { method: "GET", path: "/api/docs/", description: "Interactive OpenAPI 3 Swagger documentation." },
      ],
    },
    engineeringDecisions: [
      {
        title: "Confidence Thresholding (`0.75`) + Offline Fallback",
        choice: "Flag low-confidence predictions for human review and include a deterministic heuristic fallback.",
        rationale: "Keeps ticket intake operational even if OpenAI is unreachable and prevents silent misrouting.",
      },
      {
        title: "Recursive Sensitive-Data Redaction in Audit Logs",
        choice: "Strip credit cards, API keys, passwords, and JWTs before persisting `AuditLog` diffs.",
        rationale: "Maintains full compliance auditability without turning the audit table into a secret-leakage risk.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Measuring whether AI triage actually helps in production",
        solution: "Built `ai_evaluation_service.py` to compare original AI predictions against human agent overrides for live Accuracy and Macro F1.",
      },
      {
        challenge: "Balancing agent workloads across specialized teams",
        solution: "Implemented least-loaded online agent selection in `assignment_service.py` scoped to the predicted routing team.",
      },
    ],
    securityAndReliability: [
      "Role-Based Access Control isolating `Customer`, `Agent`, and `Admin` perspectives.",
      "Prompt-injection sanitization and offline heuristic triage fallback.",
      "Immutable `AuditLog` with recursive masking of sensitive fields and IP tracking.",
      "DRF throttling, readiness/liveness health probes, and GitHub Actions CI.",
    ],
    testingAndValidation: {
      summary: "Verified Django and Vitest test suites documented in the repository.",
      frameworks: ["Django TestCase", "Vitest", "GitHub Actions CI", "drf-spectacular"],
      highlights: [
        "103/103 Django backend tests passing.",
        "12/12 Vitest frontend tests passing.",
        "OpenAPI 3 schema validated via `drf-spectacular`.",
      ],
    },
    techStack: [
      { layer: "Backend", items: ["Python", "Django 5.0.1", "Django REST Framework", "drf-spectacular (OpenAPI 3)"] },
      { layer: "Database", items: ["PostgreSQL 15"] },
      { layer: "AI & RAG", items: ["OpenAI API", "Semantic Embeddings", "Cosine Similarity RAG", "AI Evaluation (F1)"] },
      { layer: "Frontend & Infra", items: ["React 19", "Vite", "Recharts 3.7", "Lucide Icons", "Docker Compose", "GitHub Actions"] },
    ],
    walkthroughScreens: [
      {
        title: "Live Support Command Center",
        route: "/tickets",
        description: "Filterable ticket queue with SLA countdown badges, AI confidence flags (`needs_review`), and live event sync.",
        highlights: ["SLA countdowns", "Confidence indicators", "Least-loaded assignment"],
      },
      {
        title: "AI Agent Copilot & Knowledge Base",
        route: "/tickets/:id & /articles",
        description: "Generates cited reply drafts from internal docs, 360° case synopses, and similar precedent tickets.",
        highlights: ["Cited draft replies", "360° synopsis", "Private internal notes"],
      },
      {
        title: "Operations Analytics & Ground-Truth AI Eval",
        route: "/analytics & /audit",
        description: "Recharts dashboards for throughput, CSAT trends, Accuracy/Macro F1 evaluation, and masked audit logs.",
        highlights: ["Accuracy & Macro F1", "Human override rate", "CSAT trends"],
      },
    ],
    whatILearned: [
      "Closing the feedback loop on AI features by measuring human override rates and ground-truth Macro F1.",
      "Implementing recursive sensitive-data redaction inside immutable audit logs.",
      "Designing dynamic SLA countdowns and workload-aware routing in Django REST Framework.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
}
