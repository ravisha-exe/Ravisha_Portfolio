import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for Ravisha Rathod’s portfolio website.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="legal-page">
        <Container>
          <p className="section-index mono-label">Privacy</p>
          <h1>
            A small, transparent <em>footprint</em>.
          </h1>
          <p>
            This portfolio does not run third-party advertising trackers or sell visitor data. When
            email delivery is configured on the server, contact form submissions are used strictly
            to respond to your inquiry.
          </p>
          <h2>Contact &amp; phone privacy</h2>
          <p>
            To keep personal phone details private, the WhatsApp button routes through a
            server-side redirect (`/api/whatsapp`) instead of printing a phone number on the page.
            WhatsApp, LinkedIn, GitHub, and LeetCode are external services governed by their own
            privacy policies.
          </p>
          <h2>Spam protection</h2>
          <p>
            The contact form uses lightweight server-side validation, a hidden honeypot field, and
            temporary in-memory rate limiting to prevent automated abuse.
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
