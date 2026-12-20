import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Programming Languages",
    description: "Core languages used across coursework, DSA practice, AI prototypes, and web projects.",
    skills: ["Python", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    description: "Responsive user interfaces focused on clarity, accessibility, and clean interaction.",
    skills: [
      "React.js",
      "Responsive Web Design",
      "UI/UX",
      "Web Crypto API",
      "Speech Recognition",
    ],
  },
  {
    id: "backend",
    label: "Backend Development",
    description: "APIs, server logic, and authentication fundamentals built for real project workflows.",
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "Application Programming Interfaces (API)",
      "JWT",
      "Bcrypt",
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    description: "Generative AI, language models, and retrieval-driven applications explored through mentorship and builds.",
    skills: [
      "AI Application Development",
      "Generative AI",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "IBM Granite",
      "IBM watsonx.ai",
      "IBM Watson",
      "Agentic AI Development",
      "NLP",
      "LangFlow",
    ],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Relational and document stores used for lightweight tools and full-stack applications.",
    skills: ["SQLite", "MongoDB"],
  },
  {
    id: "tools",
    label: "Development Tools & Practice",
    description: "Cloud platforms, security foundations, workflow tools, and collaborative learning practices.",
    skills: [
      "GitHub",
      "IBM Cloud",
      "ServiceNow",
      "Cybersecurity",
      "DSA Learning",
      "Virtual Collaboration",
      "Project-based Learning",
    ],
  },
];
