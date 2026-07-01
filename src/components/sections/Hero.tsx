import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background Glow */}
      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>
      <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-blue-100 blur-3xl opacity-40"></div>

      <Container className="relative min-h-[90vh] flex items-center py-16">
        <div className="grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Left */}

          <div>

            <span className="inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">
              ✨ AI Powered Design Studio
            </span>

            <h1 className="mt-8 text-6xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-8xl">
              Designing
              <br />
              Digital Experiences
              <br />
              That Inspire Growth.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              We help startups and businesses create modern websites,
              beautiful user interfaces and memorable digital products
              through strategy, UI/UX design and development.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#portfolio">
                View Work
              </Button>

              <Button
                href="#contact"
                variant="secondary"
              >
                Get Started
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-3">

              <div className="flex -space-x-3">
                <div className="h-10 w-10 rounded-full bg-indigo-200 border-2 border-white"></div>
                <div className="h-10 w-10 rounded-full bg-purple-200 border-2 border-white"></div>
                <div className="h-10 w-10 rounded-full bg-sky-200 border-2 border-white"></div>
              </div>

              <p className="text-sm text-slate-600">
                Trusted by <strong>50+</strong> startups worldwide
              </p>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="absolute -inset-6 rounded-[40px] bg-indigo-100 blur-3xl opacity-40"></div>

            <Image
  src="/images/hero/hero.png"
  alt="Nova Studio"
  width={1100}
  height={900}
  priority
  className="relative w-full rounded-[32px] shadow-2xl"
 />

          </div>

        </div>
      </Container>
    </section>
  );
}