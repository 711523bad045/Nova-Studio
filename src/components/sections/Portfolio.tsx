import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PortfolioCard from "@/components/ui/PortfolioCard";
import { portfolio } from "@/data/portfolio";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="bg-white py-28 transition-colors duration-300 dark:bg-black"
    >
      <Container>

        <SectionHeading
          badge="Featured Work"
          title="Projects That Turn Ideas Into Experiences"
          description="Every project is crafted with attention to detail, combining strategy, design and technology."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((project) => (
            <PortfolioCard
              key={project.title}
              {...project}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}