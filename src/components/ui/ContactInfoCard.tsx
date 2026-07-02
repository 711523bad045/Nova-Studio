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
    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
        {icon}
      </div>

      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <h4 className="font-semibold text-slate-900">{value}</h4>
      </div>
    </div>
  );
}