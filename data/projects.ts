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
      "Backend pipeline using Google Gemini to auto-tag game ad creatives and KOL videos with semantic labels. Tag embeddings are clustered to surface content patterns and trends at scale.",
    tags: ["Python", "Google Gemini", "Clustering", "Computer Vision", "FastAPI"],
    span: 1,
  },
  {
    title: "LLM-as-a-Judge Agent Evaluation",
    description:
      "Backend evaluation framework using LLMs as automated judges to score AI agent outputs across accuracy, relevance, and task completion — with dataset curation and structured scoring pipelines.",
    tags: ["Python", "LLM", "Prompt Engineering", "Agent Eval", "Data Pipeline"],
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
