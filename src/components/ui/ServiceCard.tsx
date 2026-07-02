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
    <div className="group rounded-3xl border border-[#d2d2d7] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 dark:border-[#2c2c2e] dark:bg-[#1d1d1f] dark:hover:border-indigo-500/50">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
        <Icon size={28}/>
      </div>

      <h3 className="mt-8 text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-[#6e6e73] dark:text-[#86868b]">
        {description}
      </p>

      <div className="mt-8 flex items-center gap-2 font-medium text-indigo-600 dark:text-indigo-400">
        Learn More
        <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>

    </div>
  );
}