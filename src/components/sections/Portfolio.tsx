"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PortfolioCard from "@/components/ui/PortfolioCard";
import Reveal from "@/components/ui/Reveal";
import { portfolio } from "@/data/portfolio";

type Project = (typeof portfolio)[number];

export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section
      id="portfolio"
      className="bg-white py-28 transition-colors duration-300 dark:bg-black"
    >
      <Container>

        <Reveal>
          <SectionHeading
            badge="Featured Work"
            title="Projects That Turn Ideas Into Experiences"
            description="Every project is crafted with attention to detail, combining strategy, design and technology."
          />
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((project, index) => (
            <Reveal key={project.title} delay={index * 80}>
              <PortfolioCard
                {...project}
                onClick={() => setSelected(project)}
              />
            </Reveal>
          ))}
        </div>

      </Container>

      {/*
        If you already have PortfolioLightbox.tsx wired up (per handoff §8),
        render it here:

        <PortfolioLightbox
          project={selected}
          onClose={() => setSelected(null)}
        />
      */}
    </section>
  );
}