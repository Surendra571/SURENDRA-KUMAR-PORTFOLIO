export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend",
    description: "Core server-side languages, web frameworks, and API toolkits used across all six production-style projects.",
    items: [
      "Python",
      "Django",
      "FastAPI",
      "Flask",
      "Django REST Framework",
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Relational, document, and in-memory data stores for multi-tenant isolation, vector search, and caching.",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "SQLite",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Type-safe, responsive client interfaces built for operational dashboards and real-time workflows.",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    id: "ai-llm",
    title: "AI / LLM",
    description: "Structured LLM integration, retrieval pipelines, agent orchestration, and evaluation.",
    items: [
      "OpenAI API",
      "Gemini",
      "Claude",
      "LangChain",
      "RAG",
      "Embeddings",
      "Vector Databases",
      "LangGraph",
      "Tool Calling",
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    description: "Containerization, background task queues, version control, and cloud deployment platforms.",
    items: [
      "Docker",
      "Docker Compose",
      "Celery",
      "Git",
      "GitHub",
      "Vercel",
      "Render",
    ],
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Architectural practices applied to keep distributed workflows predictable, testable, and auditable.",
    items: [
      "REST APIs",
      "Authentication",
      "Authorization",
      "Async Processing",
      "Concurrency",
      "Testing",
      "API Integrations",
      "System Architecture",
    ],
  },
];
