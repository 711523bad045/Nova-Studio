import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbfbfd] transition-colors duration-300 dark:bg-black">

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

            <h1 className="mt-8 text-6xl font-semibold leading-[1.05] tracking-tight text-[#1d1d1f] transition-colors md:text-8xl dark:text-[#f5f5f7]">
              Designing
              <br />
              Digital Experiences
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                That Inspire Growth.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#6e6e73] transition-colors dark:text-[#86868b]">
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
                <div className="h-10 w-10 rounded-full border-2 border-[#fbfbfd] bg-indigo-200 dark:border-black"></div>

                <div className="h-10 w-10 rounded-full border-2 border-[#fbfbfd] bg-purple-200 dark:border-black"></div>

                <div className="h-10 w-10 rounded-full border-2 border-[#fbfbfd] bg-sky-200 dark:border-black"></div>
              </div>

              <p className="text-sm text-[#6e6e73] transition-colors dark:text-[#86868b]">
                Trusted by <strong className="text-[#1d1d1f] dark:text-[#f5f5f7]">50+</strong>{" "}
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
              className="relative w-full rounded-[32px] border border-[#d2d2d7] shadow-2xl transition-all duration-300 dark:border-[#2c2c2e] dark:shadow-indigo-950/20"
            />

          </div>

        </div>

      </Container>

    </section>
  );
}