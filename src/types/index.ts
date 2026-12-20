export type LinkKind = "github" | "demo";

export type ProjectVisualVariant =
  | "pdfkit"
  | "research"
  | "chatbot"
  | "network"
  | "editorial"
  | "translation"
  | "security";

export type Project = {
  title: string;
  eyebrow: string;
  period?: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
  note?: string;
  visual: ProjectVisualVariant;
  tone: "charcoal" | "terracotta" | "sage" | "blush" | "cream";
};

export type SkillGroup = {
  id: string;
  label: string;
  description: string;
  skills: string[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  description?: string;
};

export type EducationItem = {
  institution: string;
  program: string;
  period: string;
  grade?: string;
  note?: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  issued: string;
  credentialUrl?: string;
  description?: string;
};
