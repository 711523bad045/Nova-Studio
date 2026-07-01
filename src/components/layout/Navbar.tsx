"use client";

import Link from "next/link";
import Container from "../ui/Container";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-white/80 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Nova<span className="text-primary">Studio</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-primary"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:scale-105"
        >
          Let's Talk
        </a>
      </Container>
    </header>
  );
}