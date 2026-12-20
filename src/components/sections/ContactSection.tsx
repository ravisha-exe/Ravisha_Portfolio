import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GitBranch,
  Mail,
  MessageCircle,
} from "lucide-react";

import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/ui/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell" aria-labelledby="contact-title">
      <Container>
        <div className="contact-grid" data-reveal>
          <div>
            <SectionHeading
              eyebrow="06 / Contact"
              title={
                <>
                  Let&apos;s build something <em>thoughtful</em>.
                </>
              }
              titleId="contact-title"
              description={
                <p>
                  Open to internships, project collaborations, and conversations across full-stack
                  web development and AI/ML engineering. For privacy, phone outreach redirects
                  directly to WhatsApp without displaying the number publicly.
                </p>
              }
            />

            <div className="contact-channels">
              <a className="channel-row" href={`mailto:${profile.contact.email}`}>
                <div className="channel-row__left">
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <span className="channel-row__label mono-label">Email</span>
                    <span className="channel-row__value">{profile.contact.email}</span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                className="channel-row"
                href={profile.contact.whatsappRedirect}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Start a private WhatsApp conversation with Ravisha Rathod"
              >
                <div className="channel-row__left">
                  <MessageCircle size={18} aria-hidden="true" />
                  <div>
                    <span className="channel-row__label mono-label">WhatsApp</span>
                    <span className="channel-row__value">Message privately on WhatsApp</span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                className="channel-row"
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="channel-row__left">
                  <BriefcaseBusiness size={18} aria-hidden="true" />
                  <div>
                    <span className="channel-row__label mono-label">LinkedIn</span>
                    <span className="channel-row__value">linkedin.com/in/ravisha-rathod</span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                className="channel-row"
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="channel-row__left">
                  <GitBranch size={18} aria-hidden="true" />
                  <div>
                    <span className="channel-row__label mono-label">GitHub</span>
                    <span className="channel-row__value">github.com/ravisha3110</span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                className="channel-row"
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="channel-row__left">
                  <Code2 size={18} aria-hidden="true" />
                  <div>
                    <span className="channel-row__label mono-label">LeetCode</span>
                    <span className="channel-row__value">leetcode.com/u/Ravisha3110</span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
