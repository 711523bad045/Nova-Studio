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
    <section className="border-y border-slate-200 bg-white py-12">
      <Container>
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
            Inspired by modern product teams
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-10 text-2xl font-bold text-slate-500 dark:text-slate-600">
            {companies.map((company) => (
              <span
                key={company}
                className="transition hover:text-slate-900 dark:hover:text-white"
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