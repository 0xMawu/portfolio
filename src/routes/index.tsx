import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { FlowBackdrop } from "@/components/FlowBackdrop";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { StackSection } from "@/components/StackSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "0xMawu — Mawuenam Anyawoe | Software & AI/ML" },
      {
        name: "description",
        content:
          "Mawuenam Anyawoe, software developer and KNUST Computer Science student exploring AI/ML systems and automation. Explore projects and download my CV.",
      },
      { property: "og:title", content: "0xMawu — Mawuenam Anyawoe" },
      {
        property: "og:description",
        content:
          "Practical software, AI/ML systems and automation. Selected work by Mawuenam Anyawoe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [loaded, setLoaded] = useState(false);
  const done = useCallback(() => setLoaded(true), []);

  return (
    <div id="top" className="relative min-h-screen bg-ink text-sand">
      {!loaded && <Loader onDone={done} />}
      <FlowBackdrop />
      <Nav />
      <main className="portfolio-surface relative z-10">
        <Hero started={loaded} />
        <About />
        <Projects />
        <StackSection />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
