export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  span?: 1 | 2; // desktop column span in the grid
}

export const projects: Project[] = [
  {
    title: "Mini Program — F&B Ordering & Loyalty Platform",
    description:
      "A full-featured F&B mini program covering online ordering, loyalty points, and table reservations — paired with a fullstack back office for user management, WhatsApp broadcast messaging, and authentication. Handled frontend for the mini program and fullstack for the back office using Next.js, React.js, and MySQL.",
    tags: ["Next.js", "React.js", "TypeScript", "MySQL", "WhatsApp API", "Prisma"],
    span: 2,
  },
  {
    title: "Alpha — Multi-Tenant Messaging Platform",
    description:
      "Side project. A B2B SaaS platform for companies to manage sub-users, reload credits, and use them for OTP authentication and broadcast messaging across WhatsApp, Email, and SMS.",
    tags: ["Next.js", "TypeScript", "MySQL", "Prisma", "WhatsApp API"],
    span: 1,
  },
  {
    title: "Visual AI Content Tagging & Clustering",
    description:
      "Production FastAPI service that clusters game ad creatives and KOL videos into ranked trending topics across 20+ mobile game titles. Uses a multi-stage LLM pipeline (taxonomy building → topic assignment → quality check) powered by Google Gemini — no vector embeddings. Enriches video metadata via BigQuery, persists topics across weekly runs for trend continuity, and serves results to a frontend dashboard.",
    tags: ["Python", "FastAPI", "Google Gemini", "BigQuery", "PostgreSQL", "Docker"],
    span: 1,
  },
  {
    title: "LLM-as-a-Judge Agent Evaluation",
    description:
      "Automated evaluation framework for an internal AI data assistant, scoring responses across task completeness, result correctness, clarity, and user sentiment. Benchmarks the agent head-to-head against GPT-4.1, Gemini 2.5 Flash, and Doubao. Runs concurrent async pipelines, writes scores to BigQuery, and pushes bad cases to team WeCom alerts.",
    tags: ["Python", "GPT-4.1", "Gemini", "BigQuery", "LangFuse", "RAGAS"],
    span: 1,
  },
  {
    title: "WhatsApp AI Chatbot",
    description:
      "LLM-powered intelligent agent on WhatsApp for checking loyalty points and order statuses via natural conversation. Self-hosted using Ollama and llama.cpp for low-cost in-house AI delivery.",
    tags: ["Python", "TypeScript", "Ollama", "llama.cpp", "vLLM", "WhatsApp API"],
    span: 1,
  },
];
