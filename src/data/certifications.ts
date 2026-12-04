export interface Certification {
  title: string;
  issuer: string;
  category: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Oracle OCI 2025 Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure",
    category: "AI & Cloud",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    category: "Cloud",
  },
  {
    title: "Microsoft Azure AZ-900",
    issuer: "Microsoft Azure Fundamentals",
    category: "Cloud",
  },
  {
    title: "Generative AI with LLMs",
    issuer: "DeepLearning.AI",
    category: "AI & LLMs",
  },
  {
    title: "ChatGPT API Tool Use",
    issuer: "Function Calling & Agents",
    category: "AI Agents",
  },
  {
    title: "Python (Verified Skill)",
    issuer: "HackerRank",
    category: "Programming",
  },
  {
    title: "SQL (Verified Skill)",
    issuer: "HackerRank",
    category: "Databases",
  },
  {
    title: "JavaScript (Verified Skill)",
    issuer: "HackerRank",
    category: "Programming",
  },
  {
    title: "Core Java Basics",
    issuer: "HackerRank",
    category: "Programming",
  },
];
