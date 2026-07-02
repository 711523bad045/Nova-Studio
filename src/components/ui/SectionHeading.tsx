type Props = {
  badge: string;
  title: string;
  description: string;
};

export default function SectionHeading({
  badge,
  title,
  description,
}: Props) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">

      <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
        {badge}
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl dark:text-white">
        {title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
        {description}
      </p>

    </div>
  );
}