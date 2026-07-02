type Props = {
  value: string;
  label: string;
};

export default function StatCard({
  value,
  label,
}: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20">

      <h3 className="text-5xl font-semibold tracking-tight text-indigo-400">
        {value}
      </h3>

      <p className="mt-4 text-[#a1a1a6]">
        {label}
      </p>

    </div>
  );
}