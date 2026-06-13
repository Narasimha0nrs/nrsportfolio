import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Objective } from "@/components/portfolio/Objective";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thanneru Sri Lakshmi Narasimha — VLSI Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Thanneru Sri Lakshmi Narasimha, a VLSI Engineer specializing in RTL design, verification, and physical design. Engineering the future of silicon.",
      },
      { property: "og:title", content: "Thanneru Sri Lakshmi Narasimha — VLSI Engineer" },
      {
        property: "og:description",
        content: "Engineering the future of silicon, from logic to layout.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Objective />
      <Contact />
      <Footer />
    </main>
  );
}
