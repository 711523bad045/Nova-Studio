import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";

import { services } from "@/data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#f5f5f7] py-28 transition-colors duration-300 dark:bg-[#161617]"
    >
      <Container>

        <SectionHeading
          badge="Our Services"
          title="Everything You Need to Build Exceptional Digital Products"
          description="We combine creativity, strategy and technology to help businesses design, build and grow modern digital experiences."
        />

        <div className="grid gap-8 md:grid-cols-2">

          {services.map((service) => (
            <ServiceCard
              key={service.title}
              {...service}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}