import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/portfolio/about";
import { Achievements, Certifications, Contact, Footer } from "@/components/portfolio/closing";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { Dock } from "@/components/portfolio/dock";
import { Experience } from "@/components/portfolio/experience";
import { Header, Hero } from "@/components/portfolio/header-hero";
import { Divider } from "@/components/portfolio/primitives";
import { Skills } from "@/components/portfolio/skills";
import { useRevealObserver, useSmoothScroll } from "@/components/portfolio/smooth-scroll";
import { Works } from "@/components/portfolio/works";

const TITLE = "Bobby Devarapu — Software Engineer";
const DESCRIPTION =
  "Bobby Devarapu — Software Engineer specializing in Java, Spring Boot, and AWS.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useSmoothScroll();
  useRevealObserver();

  return (
    <>
      <CustomCursor />
      <div className="relative z-10">
        <Divider />
        <Header />
        <Divider />
        <main>
          <Hero />
          <Divider />
          <Works />
          <Divider />
          <Experience />
          <Divider />
          <Skills />
          <Divider />
          <About />
          <Divider />
          <Certifications />
          <Divider />
          <Achievements />
          <Divider />
          <Contact />
        </main>
        <Divider />
        <Footer />
      </div>
      <Dock />
    </>
  );
}
