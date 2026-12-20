import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "PDFkit",
    eyebrow: "Privacy-first PDF utility suite",
    description:
      "A privacy-first PDF utility monorepo bringing compression, format conversion, visual page management, encryption, watermarking, and signatures into a single clean workflow with ephemeral file handling.",
    problem:
      "Everyday PDF tasks — shrinking oversized files, converting DOCX/images, rearranging pages, or adding signatures — are typically fragmented across ad-heavy sites with unclear retention practices.",
    features: [
      "Multi-pass compression engine with 4 presets and target-size compression",
      "Document conversion: Word (DOCX), Text, Images ↔ PDF with ZIP export",
      "Visual page management: merge, split, rotate, delete, and drag-and-drop reorder",
      "Security & annotation: protect, unlock, watermark, and HTML5 signature pad",
    ],
    stack: [
      "TypeScript",
      "React 18",
      "Node.js",
      "Fastify",
      "Tailwind CSS",
      "PDF.js",
      "pdf-lib",
      "Sharp",
      "Docker",
    ],
    githubUrl: "https://github.com/ravisha3110/PDFkit",
    note: "Forked & maintained from void-tech-shiv/PDFkit · MIT License.",
    visual: "pdfkit",
    tone: "charcoal",
  },
  {
    title: "Research Agent — IBM Granite × arXiv",
    eyebrow: "AI research assistant",
    period: "Jun – Jul 2026",
    description:
      "An AI-powered research assistant that retrieves papers from arXiv, generates IBM Granite summaries, synthesizes literature reviews, recommends follow-up topics, and connects directly to abstracts and PDFs inside a Flask web application.",
    problem:
      "Navigating dense academic search results on arXiv and stitching together literature reviews manually slows down early-stage research.",
    features: [
      "Automated paper retrieval from the arXiv API",
      "IBM Granite-powered summaries and literature review synthesis",
      "Follow-up research topic recommendations",
      "Direct abstract and PDF access backed by SQLite storage",
    ],
    stack: ["Python", "Flask", "IBM Granite", "arXiv API", "SQLite"],
    githubUrl: "https://github.com/ravisha3110/IBM-Granite-ResearchAgent_edunet",
    note: "Built during the Edunet Foundation × IBM SkillsBuild program.",
    visual: "research",
    tone: "sage",
  },
  {
    title: "LinguaFlow",
    eyebrow: "AI language translation",
    description:
      "A real-time multilingual translation platform featuring automatic language detection, voice input, translation history, character tracking, and dark/light theme support.",
    problem:
      "Everyday cross-language communication often splits text translation, speech input, and history tracking across separate tools.",
    features: [
      "Automatic source language detection and multi-language output",
      "Browser-based voice input via Speech Recognition",
      "Real-time translation history and character count tracking",
      "Light and dark reading modes for extended sessions",
    ],
    stack: ["React.js", "Node.js", "Express.js", "Translation API", "Speech Recognition"],
    githubUrl: "https://github.com/ravisha3110/codeAlpha_LinguaFlow",
    demoUrl: "https://code-alpha-lingua-flow.vercel.app",
    visual: "translation",
    tone: "terracotta",
  },
  {
    title: "PassCheck",
    eyebrow: "Privacy-first security toolkit",
    description:
      "A client-side password security toolkit combining strength and entropy analysis, SHA-1 k-anonymity breach checks, and secure password generation designed to minimize sensitive data exposure.",
    problem:
      "Checking password safety on untrusted servers risks exposing the very credentials users are trying to protect.",
    features: [
      "Local password strength and entropy estimation",
      "SHA-1 k-anonymity breach lookup without transmitting plaintext",
      "Secure client-side password generation via Web Crypto API",
      "Privacy-first UX keeping analysis on the user’s device",
    ],
    stack: ["JavaScript", "Web Crypto API", "SHA-1 k-anonymity", "Privacy-first UX"],
    githubUrl: "https://github.com/void-tech-shiv/Passcheck",
    note: "Collaborated with Shivanshu Satyajeet.",
    visual: "security",
    tone: "blush",
  },
  {
    title: "ConnectSphere",
    eyebrow: "Full-stack social platform",
    description:
      "A full-stack social networking application built to practice user authentication, profile management, posts, reactions, follow graphs, personalized feeds, and secured backend APIs.",
    problem:
      "Coordinating identity, relationships, and feed updates cleanly across frontend views and database models requires structured API security.",
    features: [
      "Token-based authentication with JWT and Bcrypt password hashing",
      "User profiles, follow relationships, and personalized feeds",
      "Post publishing and reaction workflows backed by MongoDB",
      "REST API architecture built with Node.js and Express.js",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Bcrypt"],
    githubUrl: "https://github.com/ravisha3110/codeAlpha_connectSphere",
    visual: "network",
    tone: "cream",
  },
  {
    title: "AI-Powered FAQ Chatbot",
    eyebrow: "Natural language interface",
    period: "Jun 2026",
    description:
      "An intelligent FAQ chatbot leveraging NLP and semantic search for category browsing, intent-aware question matching, and responsive real-time answers.",
    problem:
      "Static FAQ pages force visitors to scan long lists when their phrasing does not match exact keyword headings.",
    features: [
      "NLP-based semantic matching for user questions",
      "Structured category browsing alongside conversational search",
      "Real-time response flow backed by MongoDB",
      "Responsive web interface designed for quick lookup",
    ],
    stack: ["JavaScript", "Node.js", "Express.js", "MongoDB", "NLP"],
    githubUrl: "https://github.com/ravisha3110/codeAlpha_faqBot",
    visual: "chatbot",
    tone: "charcoal",
  },
  {
    title: "LUXE Ecommerce",
    eyebrow: "Editorial web storefront",
    description:
      "A fashion e-commerce storefront focused on product browsing, search, shopping cart management, responsive grids, typographic hierarchy, and measured visual spacing.",
    problem:
      "Crowded storefront layouts distract from product imagery and complicate straightforward browsing and cart updates.",
    features: [
      "Product catalog browsing with live search filtering",
      "Interactive shopping cart management",
      "Responsive multi-breakpoint layout",
      "Refined typography, whitespace, and UI/UX pacing",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Responsive Web Design", "UI/UX"],
    githubUrl: "https://github.com/ravisha3110/codeAlpha_Ecommerce",
    visual: "editorial",
    tone: "blush",
  },
];
