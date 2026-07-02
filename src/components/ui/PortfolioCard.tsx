"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type PortfolioCardProps = {
  image: string;
  title: string;
  category: string;
  description?: string;
  onClick?: () => void;
};

export default function PortfolioCard({
  image,
  title,
  category,
  onClick,
}: PortfolioCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full overflow-hidden rounded-3xl border border-[#d2d2d7] bg-white text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-indigo-300 focus-visible:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:border-[#2c2c2e] dark:bg-[#1d1d1f] dark:hover:border-indigo-500/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {/* Gradient overlay — fades in on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100" />

        {/* Category badge */}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[#1d1d1f] backdrop-blur transition-transform duration-300 ease-out group-hover:-translate-y-0.5 dark:bg-black/60 dark:text-[#f5f5f7]">
          {category}
        </span>

        {/* "View project" CTA — slides up on hover */}
        <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100">
          <span className="text-sm font-medium text-white">
            View project
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1d1d1f] transition-transform duration-300 ease-out group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>

      {/* Title below image — stays static, always readable */}
      <div className="p-6">
        <h3 className="text-lg font-semibold tracking-tight text-[#1d1d1f] transition-colors duration-300 group-hover:text-indigo-600 dark:text-[#f5f5f7] dark:group-hover:text-indigo-400">
          {title}
        </h3>
        <p className="mt-1 text-sm text-[#6e6e73] dark:text-[#86868b]">
          {category}
        </p>
      </div>
    </button>
  );
}