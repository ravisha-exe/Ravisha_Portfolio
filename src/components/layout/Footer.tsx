import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-top">
          <div>
            <Link className="footer-wordmark" href="/#home">
              {profile.firstName} <em>{profile.lastName}</em>
            </Link>
            <p className="footer-summary">
              Developer &amp; AI/ML student at SRMIST crafting practical web applications,
              intelligent tools, and thoughtful software.
            </p>
          </div>

          <div>
            <p className="footer-col-title mono-label">Navigate</p>
            <ul className="footer-list">
              <li>
                <Link href="/#home">Home</Link>
              </li>
              <li>
                <Link href="/#about">About</Link>
              </li>
              <li>
                <Link href="/#skills">Skills</Link>
              </li>
              <li>
                <Link href="/#projects">Projects</Link>
              </li>
              <li>
                <Link href="/#journey">Journey</Link>
              </li>
              <li>
                <Link href="/#contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-col-title mono-label">Connect</p>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${siteConfig.email}`}>
                  Email <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={siteConfig.whatsappRedirect} target="_blank" rel="noopener noreferrer">
                  WhatsApp <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={siteConfig.leetcodeUrl} target="_blank" rel="noopener noreferrer">
                  LeetCode <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
