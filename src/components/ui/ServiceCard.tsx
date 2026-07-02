import { ArrowUpRight } from "lucide-react";

type Props = {
  icon: React.ElementType;
  title: string;
  description: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: Props) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
        <Icon size={28}/>
      </div>

      <h3 className="mt-8 text-2xl font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
        {description}
      </p>

      <div className="mt-8 flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400">
        Learn More
        <ArrowUpRight size={18}/>
      </div>

    </div>
  );
}