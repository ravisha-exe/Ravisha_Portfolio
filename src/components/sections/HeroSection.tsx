import { existsSync } from "node:fs";
import path from "node:path";

import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { HeroStage } from "@/components/three/HeroStage";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

export function HeroSection() {
  const glbFullPath = path.join(process.cwd(), "public", "models", "character", "ravisha-avatar.glb");
  const hasGlbAsset = existsSync(glbFullPath);

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-meta-bar mono-label">
              <span className="hero-meta-bar__item">
                <span className="status-dot" aria-hidden="true" />
                {profile.availability}
              </span>
              <span className="hero-meta-bar__item">
                <MapPin size={13} aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <div>
              <h1 id="hero-title" className="hero-name">
                {profile.firstName}
                <br />
                <em>{profile.lastName}</em>
              </h1>
            </div>

            <p className="hero-role">{profile.role}</p>

            <p className="hero-lede">{profile.headline}</p>

            <div className="hero-actions">
              <Button href="#projects">
                Explore My Work <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
              <Button href="#contact" variant="secondary">
                Let&apos;s Connect <ArrowDownRight size={15} aria-hidden="true" />
              </Button>
            </div>

            <div className="hero-profiles" aria-label="Professional profiles">
              <a
                className="hero-profile-link"
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                className="hero-profile-link"
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                className="hero-profile-link"
                href={profile.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <HeroStage hasGlbAsset={hasGlbAsset} />
        </div>

        <div className="hero-bottom-strip mono-label">
          <span>01 / Portfolio Edition</span>
          <span>Scroll to explore ↓</span>
        </div>
      </Container>
    </section>
  );
}
