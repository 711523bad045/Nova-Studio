import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-tight transition-all duration-300";

  const styles = {
    primary:
      "bg-[#1d1d1f] text-white hover:bg-indigo-600 hover:-translate-y-0.5 dark:bg-white dark:text-[#1d1d1f] dark:hover:bg-indigo-400 dark:hover:text-white",

    secondary:
      "border border-[#d2d2d7] bg-transparent text-[#1d1d1f] hover:border-[#1d1d1f] dark:border-[#424245] dark:text-[#f5f5f7] dark:hover:border-[#f5f5f7]",
  };

  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </Link>
  );
}