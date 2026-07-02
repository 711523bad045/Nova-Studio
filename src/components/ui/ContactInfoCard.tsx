import { ReactNode } from "react";

type Props = {
  icon: ReactNode;
  title: string;
  value: string;
};

export default function ContactInfoCard({
  icon,
  title,
  value,
}: Props) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-[#d2d2d7] bg-white p-5 transition-colors duration-300 hover:border-indigo-300 dark:border-[#2c2c2e] dark:bg-[#1d1d1f] dark:hover:border-indigo-500/50">
      <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
        {icon}
      </div>

      <div>
        <p className="text-sm text-[#6e6e73] dark:text-[#86868b]">{title}</p>
        <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{value}</h4>
      </div>
    </div>
  );
}