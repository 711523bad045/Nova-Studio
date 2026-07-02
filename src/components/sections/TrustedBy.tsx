import Container from "@/components/ui/Container";

const companies = [
  "Google",
  "Spotify",
  "Adobe",
  "Slack",
  "Airbnb",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-[#d2d2d7] bg-[#fbfbfd] py-12 transition-colors duration-300 dark:border-[#2c2c2e] dark:bg-black">
      <Container>
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#6e6e73] dark:text-[#86868b]">
            Inspired by modern product teams
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-10 text-2xl font-semibold text-[#86868b] dark:text-[#6e6e73]">
            {companies.map((company) => (
              <span
                key={company}
                className="transition hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7]"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}