import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="not-found-page">
        <Container>
          <p className="section-index mono-label">404 / Not Found</p>
          <h1>
            This page isn&apos;t in the <em>archive</em>.
          </h1>
          <p>The page may have moved, or the address might be incomplete.</p>
          <Button href="/">
            Return Home <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
        </Container>
      </main>
      <Footer />
    </>
  );
}
