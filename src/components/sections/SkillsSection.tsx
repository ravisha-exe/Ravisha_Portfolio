"use client";

import { useState } from "react";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleGroups =
    selectedId === "all"
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedId);

  return (
    <section id="skills" className="section-shell" aria-labelledby="skills-title">
      <Container>
        <div className="section-heading-row" data-reveal>
          <SectionHeading
            eyebrow="03 / Technical Toolkit"
            title={
              <>
                Skills organized by <em>discipline</em>.
              </>
            }
            titleId="skills-title"
            description={
              <p>
                Verified technologies and areas of practice across internships, coursework, and
                shipped projects — presented without arbitrary percentage bars.
              </p>
            }
          />
        </div>

        <div className="skills-layout" data-reveal>
          <div className="skills-tabs" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === "all"}
              className={`skill-tab${selectedId === "all" ? " skill-tab--active" : ""}`}
              onClick={() => setSelectedId("all")}
            >
              All ({skillGroups.length})
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedId === group.id}
                className={`skill-tab${selectedId === group.id ? " skill-tab--active" : ""}`}
                onClick={() => setSelectedId(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="skills-table" role="tabpanel">
            {visibleGroups.map((group, idx) => (
              <article className="skill-row" key={group.id}>
                <div className="skill-row__meta">
                  <span className="skill-row__index mono-label">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="skill-row__title">{group.label}</h3>
                    <p className="skill-row__desc">{group.description}</p>
                  </div>
                </div>

                <ul className="skill-tags" aria-label={`${group.label} technologies`}>
                  {group.skills.map((skill) => (
                    <li className="skill-tag" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
