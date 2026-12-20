"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Container } from "@/components/layout/Container";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home", index: "01" },
  { label: "About", href: "#about", index: "02" },
  { label: "Skills", href: "#skills", index: "03" },
  { label: "Projects", href: "#projects", index: "04" },
  { label: "Journey", href: "#journey", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observed = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1)),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-22% 0px -60%", threshold: [0.05, 0.25, 0.55] },
    );

    observed.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <header className={cn("site-header", scrolled && "site-header--scrolled")}>
      <Container className="nav-wrap">
        <Link className="brand-mark" href="/#home" onClick={() => setIsOpen(false)}>
          <span>{profile.name}</span>
          <span className="brand-mark__index" aria-hidden="true">
            RR
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={`/${link.href}`}
              aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </Container>

      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={cn("mobile-nav", isOpen && "mobile-nav--open")}
      >
        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={`/${link.href}`}
              tabIndex={isOpen ? 0 : -1}
              aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
              <span>{link.index}</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-nav__footer">
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}>
            LinkedIn ↗
          </a>
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}>
            GitHub ↗
          </a>
          <a href={profile.contact.leetcode} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}>
            LeetCode ↗
          </a>
        </div>
      </div>
    </header>
  );
}
