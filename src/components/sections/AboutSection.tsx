import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-shell section-shell--cream"
      aria-labelledby="about-title"
    >
      <Container>
        <div className="about-grid" data-reveal>
          <div>
            <SectionHeading
              eyebrow="02 / About"
              title={
                <>
                  Curiosity, shaped into <em>working</em> software.
                </>
              }
              titleId="about-title"
            />
            <div style={{ marginTop: "2rem" }}>
              <Button
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                variant="text"
              >
                Read LinkedIn profile <ArrowUpRight size={14} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="about-editorial">
            <p className="about-statement">{profile.introduction}</p>
            <p className="about-body">{profile.secondaryBio}</p>

            <div className="about-ledger">
              <div className="ledger-row">
                <span className="ledger-row__label mono-label">Education</span>
                <span className="ledger-row__value">{profile.education}</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-row__label mono-label">Current CGPA</span>
                <span className="ledger-row__value">8.14 (SRMIST · LinkedIn record)</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-row__label mono-label">Base</span>
                <span className="ledger-row__value">{profile.location}</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-row__label mono-label">Focus</span>
                <span className="ledger-row__value">Web Systems · Generative AI · DSA</span>
              </div>
            </div>

            <div className="about-focus-grid">
              {profile.focusAreas.map((area) => (
                <article className="about-focus-item" key={area.index}>
                  <span className="mono-label" style={{ color: "var(--accent-terracotta-deep)" }}>
                    {area.index}
                  </span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
