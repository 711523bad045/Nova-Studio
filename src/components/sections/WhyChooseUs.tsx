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
    <section className="relative overflow-hidden bg-[#0a0a0c] py-28">

      <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[140px]"></div>

      <Container className="relative">
        <SectionHeading
          onDark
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
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
            >
              <CheckCircle2 className="text-indigo-400" />
              <span className="font-medium text-[#f5f5f7]">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}