// PLACEHOLDER CONTENT
// Replace every bracketed value below with your real information before
// deploying. Nothing in this file is fabricated on your behalf — the site
// intentionally ships with obvious placeholders instead of invented facts.

export const profile = {
  name: "Maria Parveen",
  role: "AI / ML Engineer",
  hook:
    "I help AI startups and SaaS teams design and ship the machine learning systems behind their product — from RAG pipelines to production-ready ML infrastructure.",
  location: "Lahore, Pakistan",
  email: "mariaparveen570@gmail.com",
  github: "https://github.com/[yourusername]",
  linkedin: "https://linkedin.com/in/[yourusername]",
  resumeUrl: "/resume.pdf",
  avatarUrl: "/avatar.jpg",
  availability: "Open to full-time roles & freelance projects",
  whatsapp: "+923184301769",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export type SkillCategory = "Frontend" | "Backend" | "AI / ML" | "Tools & Cloud";

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number; // 0-100, placeholder — set to your real level
}

export const skills: Skill[] = [
  { name: "React", category: "Frontend", proficiency: 90 },
  { name: "Next.js", category: "Frontend", proficiency: 88 },
  { name: "TypeScript", category: "Frontend", proficiency: 85 },
  { name: "Tailwind CSS", category: "Frontend", proficiency: 90 },
  { name: "Three.js", category: "Frontend", proficiency: 70 },
  { name: "Node.js", category: "Backend", proficiency: 85 },
  { name: "Python / FastAPI", category: "Backend", proficiency: 88 },
  { name: "PostgreSQL", category: "Backend", proficiency: 80 },
  { name: "REST / GraphQL APIs", category: "Backend", proficiency: 85 },
  { name: "LangChain / RAG", category: "AI / ML", proficiency: 80 },
  { name: "OpenAI / LLM APIs", category: "AI / ML", proficiency: 82 },
  { name: "Vector Databases", category: "AI / ML", proficiency: 75 },
  { name: "Docker", category: "Tools & Cloud", proficiency: 80 },
  { name: "AWS / GCP", category: "Tools & Cloud", proficiency: 72 },
  { name: "Git / CI-CD", category: "Tools & Cloud", proficiency: 88 },
];

export interface Project {
  id: string;
  title: string;
  image: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "pdf-rag-assistant",
    title: "Secure PDF RAG Assistant",
    image: "/pdf.jpg",
    summary:
      "An AI-powered app that lets users sign in with Google, upload PDFs, and get source-cited answers via a full RAG pipeline.",
    problem:
      "Reading through long PDFs to find specific answers is slow, and most PDF chat tools skip auth, quotas, and multi-user isolation entirely.",
    solution:
      "Built the full pipeline — extraction, chunking, embeddings, ChromaDB retrieval, and LLM answer generation — behind Google OAuth login, with per-user quotas, chat history, and an admin dashboard.",
    stack: ["Python", "Streamlit", "ChromaDB", "OpenAI API", "SQLite"],
    github: "https://github.com/[yourusername]/pdf-rag-assistant",
    demo: "[your Streamlit Cloud URL]",
    featured: true,
  },
  {
    id: "sales-dashboard",
    title: "Sales Performance Dashboard",
    image: "/sales.jpg",
    summary:
      "A YTD sales analytics dashboard tracking KPIs, targets, and profitability across products, regions, and channels.",
    problem:
      "Leadership needed a single view of sales performance against target instead of digging through raw spreadsheets.",
    solution:
      "Built KPI tiles (sales, target achievement, gross profit margin) alongside product/category, regional, and channel breakdowns, plus inventory and receivable days-outstanding tracking. [Add the exact tool — Power BI / Tableau / Excel — and data source.]",
    stack: ["Data Visualization", "KPI Reporting", "[Add BI tool]"],
    github: "https://github.com/[yourusername]/[repo]",
    demo: "[your dashboard/report URL]",
    featured: true,
  },
  {
    id: "gradientflow-salon",
    title: "GradientFlow — Salon Booking Website",
    image: "/salon.jpg",
    summary:
      "A business website for a beauty salon with a full service catalog, category filtering, and online appointment booking.",
    problem:
      "The salon needed a professional web presence where clients could browse services by category and book appointments online instead of calling in.",
    solution:
      "Built a site with a categorized service catalog, an online appointment booking flow, and clear calls to action for new clients.",
    stack: ["Next.js", "React"],
    github: "https://github.com/[yourusername]/[repo]",
    demo: "https://web-alpha-sepia-53.vercel.app/",
  },
];
