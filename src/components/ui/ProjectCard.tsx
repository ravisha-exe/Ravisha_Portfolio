import { ArrowUpRight, GitBranch, Globe } from "lucide-react";

import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import type { Project } from "@/types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isFeatured = index === 0;
  const isReverse = index > 0 && index % 2 === 1;
  const isLightArt = project.tone === "blush" || project.tone === "cream";

  const toneClass =
    project.tone === "terracotta"
      ? " project-art--terracotta"
      : project.tone === "sage"
        ? " project-art--sage"
        : project.tone === "blush"
          ? " project-art--blush"
          : project.tone === "cream"
            ? " project-art--cream"
            : "";

  const entryClass = [
    "project-entry",
    isFeatured ? "project-entry--featured" : "",
    isReverse ? "project-entry--reverse" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={entryClass} data-reveal>
      <div className={`project-art${toneClass}`}>
        <ProjectArtwork variant={project.visual} isLight={isLightArt} />
        <div className="project-art__top mono-label">
          <span>Project {String(index + 1).padStart(2, "0")}</span>
          {isFeatured ? (
            <span className="project-featured-badge">Featured</span>
          ) : (
            <span>{project.period ?? "GitHub Repo"}</span>
          )}
        </div>
        <div className="project-art__bottom">
          <span className="project-art__title-ghost">{project.eyebrow}</span>
        </div>
      </div>

      <div className="project-body">
        <div className="project-meta mono-label">
          <span className="project-number">
            {String(index + 1).padStart(2, "0")} / {project.eyebrow}
          </span>
          {project.period ? <span>{project.period}</span> : null}
        </div>

        <h3 className="project-title">{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <div className="project-detail-grid">
          <div className="project-detail-block">
            <span className="mono-label" style={{ color: "var(--accent-terracotta-deep)" }}>
              Problem
            </span>
            <p>{project.problem}</p>
          </div>
          <div className="project-detail-block">
            <span className="mono-label" style={{ color: "var(--accent-sage-deep)" }}>
              Key Features
            </span>
            <ul className="project-features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="tag-list" aria-label={`${project.title} technologies`}>
          {project.stack.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        {project.note ? <p className="project-note">{project.note}</p> : null}

        <div className="project-links">
          <a
            className="project-link project-link--primary"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            <GitBranch size={14} aria-hidden="true" />
            GitHub Repository
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          {project.demoUrl ? (
            <a
              className="project-link"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
            >
              <Globe size={14} aria-hidden="true" />
              Live Demo
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
