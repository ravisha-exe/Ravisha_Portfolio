import { profile } from "@/data/profile";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-domain.example";

export const siteConfig = {
  name: profile.name,
  title: "Ravisha Rathod — Developer & AI/ML Engineer",
  description:
    "Personal portfolio of Ravisha Rathod, a B.Tech AI & ML student at SRMIST building practical web applications, generative AI tools, and privacy-focused software.",
  url: siteUrl,
  linkedinUrl: profile.contact.linkedin,
  githubUrl: profile.contact.github,
  leetcodeUrl: profile.contact.leetcode,
  email: profile.contact.email,
  whatsappRedirect: profile.contact.whatsappRedirect,
};
