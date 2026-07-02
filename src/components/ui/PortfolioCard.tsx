import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type Props = {
  image: string;
  title: string;
  category: string;
};

export default function PortfolioCard({
  image,
  title,
  category,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-[#d2d2d7] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 dark:border-[#2c2c2e] dark:bg-[#1d1d1f] dark:hover:border-indigo-500/50">

      <Image
        src={image}
        alt={title}
        width={700}
        height={500}
        className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="p-6">

        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          {category}
        </p>

        <div className="mt-2 flex items-center justify-between">

          <h3 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
            {title}
          </h3>

          <ArrowUpRight className="text-indigo-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-indigo-400" />

        </div>

      </div>

    </div>
  );
}