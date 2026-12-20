"use client";

import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/Container";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="not-found-page">
      <Container>
        <p className="section-index mono-label">Error</p>
        <h1>
          Something interrupted the <em>view</em>.
        </h1>
        <p>A temporary issue prevented this page from rendering properly. Please try again.</p>
        <button className="button button--primary" type="button" onClick={() => reset()}>
          Try Again <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </Container>
    </main>
  );
}
