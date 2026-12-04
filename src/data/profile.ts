export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://surendra-kumar-portfolio.vercel.app";

export const PROFILE = {
  name: "Surendra Kumar",
  fullName: "Kuruva Surendra Kumar",
  location: "Bengaluru, India",
  email: "ksurendraa1.4@gmail.com",
  github: "https://github.com/Surendra571",
  linkedin: "https://www.linkedin.com/in/surendra571/",
  resumePath: "/Surendra_Kumar_Resume.pdf",
  portraitPath: "/images/surendra-portrait.webp",
  identities: [
    "Backend Engineer",
    "Forward Deployed Engineer",
    "AI Engineer",
    "Software Engineer",
  ],
  headline:
    "Building Intelligent Systems, Reliable Backends & AI-Powered Products.",
  heroSubtitle: "Backend Engineer & AI Enthusiast",
  heroDescription:
    "Glad you stopped by! I build scalable web applications, explore AI, and turn ideas into real-world solutions.",
  introduction:
    "I'm Surendra Kumar, a software engineer interested in building practical AI applications, scalable backend systems and intelligent automation platforms.",
  secondaryIntro:
    "I enjoy solving real-world engineering problems through Python, backend development, AI agents, API integrations and reliable system architecture.",
  philosophy:
    "Let AI handle intelligence. Let deterministic code protect correctness.",
};

export interface HighlightCard {
  title: string;
  subtitle: string;
  icon: "briefcase" | "map-pin" | "graduation-cap" | "trophy";
}

export const HIGHLIGHTS: HighlightCard[] = [
  {
    title: "Backend Engineer",
    subtitle: "Building reliable backend systems.",
    icon: "briefcase",
  },
  {
    title: "Bengaluru, India",
    subtitle: "Open to in-office opportunities.",
    icon: "map-pin",
  },
  {
    title: "MBA + B.Sc. Computer Science",
    subtitle: "Education.",
    icon: "graduation-cap",
  },
  {
    title: "AI & Cloud",
    subtitle: "Always learning.",
    icon: "trophy",
  },
];

export interface EducationItem {
  level: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export const EDUCATION: EducationItem[] = [
  {
    level: "Postgraduate Degree",
    degree: "Master of Business Administration (MBA), Finance",
    institution: "St. John's College of Engineering and Technology",
    period: "2024 – 2026",
    description:
      "Business strategy, financial systems thinking, accounting workflows, and product-oriented problem solving.",
  },
  {
    level: "Undergraduate Degree",
    degree: "B.Sc. Computer Science (AI/ML Specialization)",
    institution: "Vyshnavi Degree College",
    period: "2019 – 2023",
    description:
      "Computer science fundamentals, data structures, relational databases, programming, and machine learning foundations.",
  },
];

export const ENGINEERING_JOURNEY: string[] = [
  "Built a strong foundation in computer science fundamentals, algorithms, and relational database design during my B.Sc. in Computer Science (AI/ML).",
  "Focused on backend engineering with Python, Django, Django REST Framework, FastAPI, PostgreSQL, Redis, and Celery.",
  "Combined financial domain knowledge from my MBA in Finance with backend rigor—exploring double-entry ledgers, idempotency, and audit trails.",
  "Expanded into AI engineering: LLM tool calling, LangGraph workflows, Retrieval-Augmented Generation (RAG), pgvector, and grounded evaluation.",
  "Designed and shipped six end-to-end production-style systems covering e-commerce reliability, fintech reconciliation, B2B logistics, voice field-ops, meeting intelligence, and customer support.",
];

export const INTEREST_AREAS = [
  {
    title: "Backend Engineering",
    description:
      "Designing clean REST APIs, state machines, transactional outboxes, idempotent workflows, and multi-tenant relational schemas.",
    icon: "server",
  },
  {
    title: "AI & Agent Development",
    description:
      "Building LLM applications, LangGraph agents, and grounded RAG pipelines where deterministic code enforces safety and correctness.",
    icon: "sparkles",
  },
  {
    title: "Forward Deployed Engineering",
    description:
      "Translating messy operational bottlenecks—reconciliation, logistics exceptions, support triage—into reliable, auditable software.",
    icon: "compass",
  },
  {
    title: "Integration & Data Reliability",
    description:
      "Hardening third-party webhooks with HMAC verification, exponential backoff retries, circuit breakers, and dead-letter replay.",
    icon: "shield-check",
  },
] as const;
