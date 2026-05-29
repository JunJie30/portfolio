export interface Experience {
  company: string;
  role: string;
  period: string;
  bullets: string[];
}

export const experiences: Experience[] = [
  {
    company: "Tencent",
    role: "Algorithm Engineer",
    period: "Apr 2026 — Present",
    bullets: [
      "Developing backend pipelines for an LLM-as-a-judge evaluation framework that systematically scores AI agent outputs across dimensions such as accuracy, relevance, and task completion — enabling structured quality benchmarking across agent iterations.",
      "Building backend services for a multimodal visual AI system that leverages Google Gemini to automatically tag and categorise game advertisement creatives and KOL (Key Opinion Leader) video content, followed by clustering on tag embeddings to surface content patterns and trends at scale.",
      "Preparing and curating high-quality labelled datasets and structured annotation outputs as a data handoff pipeline to downstream ML teams for model training and fine-tuning.",
    ],
  },
  {
    company: "CMGI Sdn Bhd",
    role: "AI Software Developer",
    period: "Jan 2025 — Mar 2026",
    bullets: [
      "Led fullstack development of the back office system for an F&B Mini Program — handling user management, role-based access control, WhatsApp broadcast messaging, and authentication using Next.js, React.js, and MySQL.",
      "Contributed frontend development for the Mini Program itself, building responsive UI components for online ordering, loyalty points tracking, and table reservation flows.",
      "Developed an LLM-powered WhatsApp agent capable of checking loyalty points and order statuses via natural conversation, self-hosted using Ollama and llama.cpp for low-cost in-house AI delivery.",
    ],
  },
  {
    company: "CMGI Sdn Bhd",
    role: "AI Software Developer (Internship)",
    period: "Jun 2024 — Nov 2024",
    bullets: [
      "Built responsive UI/UX components for an F&B Mini Program frontend and integrated RESTful APIs for dynamic ordering and loyalty data, with PostgreSQL for database design.",
      "Built and deployed LLM-powered chatbots integrated with WhatsApp and Telegram for real-time customer conversations.",
      "Designed n8n automation workflows including a resume parser that extracts key candidate information and generates summaries using LLMs.",
    ],
  },
];
