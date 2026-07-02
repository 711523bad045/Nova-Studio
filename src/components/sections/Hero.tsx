import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white transition-colors duration-300 dark:bg-[#050816]">

      {/* Light Glow */}
      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-indigo-200 blur-3xl opacity-40 dark:hidden"></div>

      <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-blue-100 blur-3xl opacity-30 dark:hidden"></div>

      {/* Dark Glow */}
      <div className="absolute left-10 top-20 hidden h-[450px] w-[450px] rounded-full bg-indigo-700/20 blur-[120px] dark:block"></div>

      <div className="absolute right-0 bottom-0 hidden h-[450px] w-[450px] rounded-full bg-blue-700/20 blur-[120px] dark:block"></div>

      <Container className="relative flex min-h-[90vh] items-center py-16">

        <div className="grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Left */}

          <div>

            <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 transition-colors dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              ✨ AI Powered Design Studio
            </span>

            <h1 className="mt-8 text-6xl font-extrabold leading-tight tracking-tight text-slate-900 transition-colors md:text-8xl dark:text-white">
              Designing
              <br />
              Digital Experiences
              <br />
              That Inspire Growth.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 transition-colors dark:text-slate-400">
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

            <div className="mt-10 flex items-center gap-4">

              <div className="flex -space-x-3">
                <div className="h-10 w-10 rounded-full border-2 border-white bg-indigo-200 dark:border-slate-900"></div>

                <div className="h-10 w-10 rounded-full border-2 border-white bg-purple-200 dark:border-slate-900"></div>

                <div className="h-10 w-10 rounded-full border-2 border-white bg-sky-200 dark:border-slate-900"></div>
              </div>

              <p className="text-sm text-slate-600 transition-colors dark:text-slate-400">
                Trusted by <strong className="text-slate-900 dark:text-white">50+</strong>{" "}
                startups worldwide
              </p>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="absolute -inset-8 rounded-[40px] bg-indigo-200/40 blur-3xl dark:bg-indigo-600/20"></div>

            <Image
              src="/images/hero/hero.png"
              alt="Nova Studio"
              width={1100}
              height={900}
              priority
              className="relative w-full rounded-[32px] border border-slate-200 shadow-2xl transition-all duration-300 dark:border-slate-800 dark:shadow-indigo-950/20"
            />

          </div>

        </div>

      </Container>

    </section>
  );
}