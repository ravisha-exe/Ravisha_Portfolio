import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="section-shell section-shell--cream"
      aria-labelledby="projects-title"
    >
      <Container>
        <div className="section-heading-row" data-reveal>
          <SectionHeading
            eyebrow="04 / Selected Work"
            title={
              <>
                Projects built to turn <em>ideas</em> into systems.
              </>
            }
            titleId="projects-title"
            description={
              <p>
                Verified repositories and collaborations spanning document engineering, generative
                AI, full-stack web systems, natural language interfaces, and privacy-first security.
              </p>
            }
          />
          <Button
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
          >
            View All on GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </Button>
        </div>

        <div className="projects-stack">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
