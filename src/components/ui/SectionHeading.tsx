type Props = {
  badge: string;
  title: string;
  description: string;
  /** Set true when this heading sits on a section that is always dark
   *  (e.g. WhyChooseUs), regardless of the site-wide theme toggle. */
  onDark?: boolean;
};

export default function SectionHeading({
  badge,
  title,
  description,
  onDark = false,
}: Props) {
  const badgeColor = onDark
    ? "text-indigo-400"
    : "text-indigo-600 dark:text-indigo-400";

  const titleColor = onDark
    ? "text-[#f5f5f7]"
    : "text-[#1d1d1f] dark:text-[#f5f5f7]";

  const descColor = onDark
    ? "text-[#a1a1a6]"
    : "text-[#6e6e73] dark:text-[#86868b]";

  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">

      <span className={`text-sm font-semibold uppercase tracking-[0.14em] ${badgeColor}`}>
        {badge}
      </span>

      <h2 className={`mt-4 text-4xl font-semibold tracking-tight md:text-5xl ${titleColor}`}>
        {title}
      </h2>

      <p className={`mt-6 text-lg leading-8 ${descColor}`}>
        {description}
      </p>

    </div>
  );
}