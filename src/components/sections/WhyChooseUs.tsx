import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/ui/StatCard";
import { stats } from "@/data/stats";
import { CheckCircle2 } from "lucide-react";

const features = [
  "User-Centered Design",
  "Fast Development",
  "Modern Technologies",
  "Dedicated Support",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-900 py-28">
      <Container>
        <SectionHeading
          badge="Why Choose Us"
          title="Building Products That Deliver Results"
          description="We combine creativity, strategy and modern development practices to build products users love."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm"
            >
              <CheckCircle2 className="text-indigo-600" />
              <span className="font-medium  dark:text-white">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}