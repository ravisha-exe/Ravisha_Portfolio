import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for Ravisha Rathod’s portfolio website.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="legal-page">
        <Container>
          <p className="section-index mono-label">Terms</p>
          <h1>
            Simple terms for a <em>personal</em> portfolio.
          </h1>
          <p>
            Portfolio content is shared for informational purposes and evolves as projects,
            coursework, and experience progress.
          </p>
          <h2>External links</h2>
          <p>
            GitHub, LinkedIn, LeetCode, WhatsApp, and live demo links lead to third-party services
            whose availability and policies are outside this site&apos;s control.
          </p>
          <h2>Use of content</h2>
          <p>
            Please reach out to Ravisha before reusing personal imagery, 3D assets, or project
            materials in a way that implies endorsement.
          </p>
          <div style={{ marginTop: "2.5rem" }}>
            <Button href="/" variant="secondary">
              Return Home
            </Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
