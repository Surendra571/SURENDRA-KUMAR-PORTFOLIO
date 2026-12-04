export type BlogCategory =
  | "Python"
  | "Backend Engineering"
  | "API Development"
  | "AI Agents"
  | "RAG and LLMs"
  | "System Design"
  | "Software Engineering"
  | "Engineering Learnings";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Python",
  "Backend Engineering",
  "API Development",
  "AI Agents",
  "RAG and LLMs",
  "System Design",
  "Software Engineering",
  "Engineering Learnings",
];

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  isDraftExample: boolean;
  readTime: string;
  summary: string;
  relatedProject?: {
    name: string;
    slug: string;
  };
  sections: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      language: string;
      caption: string;
      code: string;
    };
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "transactional-outbox-and-dlq-patterns",
    title: "Draft Example: Transactional Outbox & Dead-Letter Queue Replay in Python Backends",
    category: "Backend Engineering",
    isDraftExample: true,
    readTime: "5 min draft note",
    summary:
      "Draft outline of how atomic database writes and outbox polling prevent lost side effects across OrderShield AI and CargoPulse.",
    relatedProject: { name: "OrderShield AI", slug: "ordershield-ai" },
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This entry is a clearly marked draft example note based on implementation patterns used in my projects. Full long-form article content will be published here.",
        ],
      },
      {
        heading: "Why Dual Writes Break Reliability",
        paragraphs: [
          "Updating an order or booking in PostgreSQL and immediately firing an HTTP webhook or Celery task in-memory creates a split-brain window: if the worker crashes or the broker is unreachable, the database commits while the downstream event is lost.",
          "Using a Transactional Outbox table inside the same ACID transaction guarantees that every state transition and its corresponding outbound event commit together.",
        ],
        codeSnippet: {
          language: "python",
          caption: "Illustrative atomic outbox pattern",
          code: `with transaction.atomic():
    order.transition_to("CONFIRMED")
    order.save()
    TransactionalOutboxEvent.objects.create(
        organization=order.organization,
        event_type="order.confirmed",
        payload={"order_id": str(order.id)},
    )`,
        },
      },
      {
        heading: "Exponential Backoff with Jitter & DLQ Replay",
        paragraphs: [
          "Outbox workers dispatch pending events with exponential backoff and random jitter to avoid thundering herds. Events exceeding max retry budgets move to a Dead-Letter Queue (`DeadLetterEvent`) for RBAC-gated, audited manual replay.",
        ],
      },
    ],
  },
  {
    slug: "llm-proposes-python-verifies",
    title: "Draft Example: Let AI Propose, Let Deterministic Python Verify",
    category: "AI Agents",
    isDraftExample: true,
    readTime: "4 min draft note",
    summary:
      "Draft notes from FinBridge and FieldOps AI on keeping LLMs unprivileged while enforcing financial invariants and confirmation gates in code.",
    relatedProject: { name: "FinBridge", slug: "finbridge" },
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This is a structured draft example note summarizing architectural patterns from FinBridge and FieldOps AI.",
        ],
      },
      {
        heading: "Separating Hypothesis Generation from State Mutation",
        paragraphs: [
          "In financial reconciliation or appointment scheduling, an LLM is great at parsing messy bank memos or conversational symptoms—but it should never directly write ledger postings or confirm bookings.",
          "In FinBridge, LangGraph proposes candidate matches with a confidence score and plain-English rationale, while deterministic Python validates currency isolation, sign parity, exact cent-level math, and maker-checker approval.",
        ],
      },
    ],
  },
  {
    slug: "tenant-scoped-rag-and-hallucination-gates",
    title: "Draft Example: Tenant-Scoped RAG & Grounded Fallbacks in MeetMind AI",
    category: "RAG and LLMs",
    isDraftExample: true,
    readTime: "4 min draft note",
    summary:
      "Draft notes on speaker-turn-aware chunking, hybrid cosine + lexical reranking, and refusing to answer when context is insufficient.",
    relatedProject: { name: "MeetMind AI", slug: "meetmind-ai" },
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This is a draft example note outlining the retrieval pipeline in MeetMind AI.",
        ],
      },
      {
        heading: "Authorization Before Vector Search",
        paragraphs: [
          "Multi-tenant RAG systems must filter accessible meeting IDs at the authorization layer before executing vector similarity search in pgvector. Returning an explicit fallback when retrieval scores fall below threshold prevents silent hallucinations.",
        ],
      },
    ],
  },
  {
    slug: "idempotent-apis-and-atomic-slot-holds",
    title: "Draft Example: Preventing Double Bookings with Atomic 10-Minute Slot Holds",
    category: "System Design",
    isDraftExample: true,
    readTime: "4 min draft note",
    summary:
      "Draft notes from FieldOps AI on using lease-based holds, optimistic locking, and SHA-256 idempotency keys under concurrent requests.",
    relatedProject: { name: "FieldOps AI", slug: "fieldops-ai" },
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This is a draft example note documenting concurrency controls in FieldOps AI.",
        ],
      },
      {
        heading: "Lease-Based Reservations & Optimistic Locking",
        paragraphs: [
          "When two customers or voice agents attempt to claim the same technician window concurrently, conditional atomic writes and a `lock_version` check ensure only one reservation succeeds, while expired 10-minute holds are automatically released by background workers.",
        ],
      },
    ],
  },
  {
    slug: "hmac-webhook-verification-and-replay-defense",
    title: "Draft Example: Securing Inbound Webhooks with HMAC-SHA256 & Deduplication",
    category: "API Development",
    isDraftExample: true,
    readTime: "4 min draft note",
    summary:
      "Draft notes on raw-body signature validation and `(organization, event_id)` deduplication across payment and logistics integrations.",
    relatedProject: { name: "CargoPulse", slug: "cargopulse" },
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This is a draft example note covering webhook ingestion reliability in OrderShield AI and CargoPulse.",
        ],
      },
      {
        heading: "Raw-Body Verification Before Parsing",
        paragraphs: [
          "Computing HMAC-SHA256 over the exact raw request bytes—combined with unique `(organization, event_id)` constraints—protects against forged payloads and duplicate carrier or gateway retries.",
        ],
      },
    ],
  },
  {
    slug: "decimal-precision-in-python-fintech",
    title: "Draft Example: Why Financial Backends Must Ban Floating-Point Arithmetic",
    category: "Python",
    isDraftExample: true,
    readTime: "3 min draft note",
    summary:
      "Draft notes on enforcing `Decimal` arithmetic and double-entry balance checks (`sum(debits) == sum(credits)`) in Python.",
    relatedProject: { name: "FinBridge", slug: "finbridge" },
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This is a draft example note on numerical correctness in Python financial backends.",
        ],
      },
      {
        heading: "Exact Cent Parity",
        paragraphs: [
          "Binary floating-point representation introduces rounding drift on base-10 currency values. Enforcing Python's `Decimal` type alongside SQL `NUMERIC` columns keeps ledger balances exact.",
        ],
      },
    ],
  },
  {
    slug: "state-machines-over-passive-crud",
    title: "Draft Example: Modeling Operational Workflows as Explicit State Machines",
    category: "Software Engineering",
    isDraftExample: true,
    readTime: "4 min draft note",
    summary:
      "Draft notes on replacing arbitrary status updates with validated transition tables in Django and FastAPI.",
    relatedProject: { name: "CargoPulse", slug: "cargopulse" },
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This is a draft example note on domain modeling with explicit state machines.",
        ],
      },
      {
        heading: "Preventing Invalid Lifecycle Jumps",
        paragraphs: [
          "Whether tracking an e-commerce order, a B2B pickup commitment, or a field-service work order, encoding allowed transitions in a dedicated state machine prevents silent data corruption.",
        ],
      },
    ],
  },
  {
    slug: "what-building-six-systems-taught-me",
    title: "Draft Example: Early-Career Lessons from Building Six End-to-End Systems",
    category: "Engineering Learnings",
    isDraftExample: true,
    readTime: "4 min draft note",
    summary:
      "Draft reflections on automated testing, Docker Compose environments, and designing AI features that degrade gracefully.",
    sections: [
      {
        heading: "Draft Notice",
        paragraphs: [
          "This is a draft example note reflecting on lessons learned while building these six portfolio projects.",
        ],
      },
      {
        heading: "Offline Fallbacks and Automated Tests Matter Most",
        paragraphs: [
          "Building deterministic fallbacks when an external LLM or provider is unavailable—and backing state machines with automated `pytest` and `vitest` suites—turns a fragile demo into dependable software.",
        ],
      },
    ],
  },
];
