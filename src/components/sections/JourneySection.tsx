import { ArrowUpRight, Award, BriefcaseBusiness, GraduationCap } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="section-shell section-shell--dark"
      aria-labelledby="journey-title"
    >
      <Container>
        <div data-reveal>
          <SectionHeading
            eyebrow="05 / Journey"
            title={
              <>
                Experience, education
                <br />
                &amp; <em>milestones</em>.
              </>
            }
            titleId="journey-title"
            description={
              <p>
                A curated architectural record of internships, leadership roles, academic progress,
                and verified credentials from Ravisha&apos;s professional profile.
              </p>
            }
          />
        </div>

        <div className="journey-band">
          {/* A. Experience & Leadership */}
          <section className="journey-subsection" aria-labelledby="journey-experience-title" data-reveal>
            <div className="journey-subsection__header">
              <span className="journey-subsection__eyebrow mono-label">
                <BriefcaseBusiness size={14} aria-hidden="true" />A · Experience &amp; Leadership
              </span>
              <h3 id="journey-experience-title">Roles &amp; Internships</h3>
            </div>

            <div className="exp-timeline">
              {experience.map((item) => (
                <article
                  className="exp-row"
                  key={`${item.role}-${item.organization}-${item.period}`}
                >
                  <div>
                    <span className="exp-row__period mono-label">{item.period}</span>
                    <span className="exp-row__mode mono-label">
                      {item.type} · {item.location}
                    </span>
                  </div>
                  <div className="exp-row__content">
                    <h4>{item.role}</h4>
                    <p className="exp-row__org">{item.organization}</p>
                    {item.description ? <p className="exp-row__desc">{item.description}</p> : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* B. Education */}
          <section className="journey-subsection" aria-labelledby="journey-education-title" data-reveal>
            <div className="journey-subsection__header">
              <span className="journey-subsection__eyebrow mono-label">
                <GraduationCap size={15} aria-hidden="true" />B · Academic Foundation
              </span>
              <h3 id="journey-education-title">Education</h3>
            </div>

            <div className="edu-grid">
              {education.map((item) => (
                <article className="edu-card" key={`${item.institution}-${item.period}`}>
                  <div>
                    <span className="exp-row__period mono-label">{item.period}</span>
                    <h4>{item.program}</h4>
                    <p className="edu-card__school">{item.institution}</p>
                  </div>
                  <div className="edu-card__footer">
                    {item.grade ? <span className="edu-grade">{item.grade}</span> : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* C. Certifications & Credentials */}
          <section className="journey-subsection" aria-labelledby="journey-cert-title" data-reveal>
            <div className="journey-subsection__header">
              <span className="journey-subsection__eyebrow mono-label">
                <Award size={14} aria-hidden="true" />C · Verified Learning
              </span>
              <h3 id="journey-cert-title">Certifications &amp; Credentials</h3>
            </div>

            <div className="cred-grid">
              {certifications.map((item) => {
                const key = `${item.title}-${item.issuer}-${item.issued}`;
                if (item.credentialUrl) {
                  return (
                    <a
                      key={key}
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cred-item cred-item--link"
                      aria-label={`Verify ${item.title} credential from ${item.issuer}`}
                    >
                      <div className="cred-item__main">
                        <h4>{item.title}</h4>
                        <p className="cred-item__issuer">{item.issuer}</p>
                      </div>
                      <div className="cred-item__side mono-label">
                        <span>{item.issued}</span>
                        <span className="cred-item__action">
                          Verify <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </div>
                    </a>
                  );
                }

                return (
                  <article key={key} className="cred-item cred-item--static">
                    <div className="cred-item__main">
                      <h4>{item.title}</h4>
                      <p className="cred-item__issuer">
                        {item.issuer}
                        {item.description ? ` — ${item.description}` : ""}
                      </p>
                    </div>
                    <div className="cred-item__side mono-label">
                      <span>{item.issued}</span>
                      <span style={{ color: "var(--muted-sage)", opacity: 0.72 }}>
                        On LinkedIn
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </Container>
    </section>
  );
}
