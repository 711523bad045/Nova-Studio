"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import Container from "../ui/Container";
import ThemeToggle from "../ui/ThemeToggle";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d2d2d7]/60 bg-[#fbfbfd]/80 backdrop-blur-xl transition-colors duration-300 dark:border-[#2c2c2e]/80 dark:bg-black/80">
      <Container className="flex h-20 items-center justify-between">

        {/* Logo */}

        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]"
        >
          Nova
          <span className="text-indigo-600 dark:text-indigo-400">Studio</span>
        </Link>

        {/* Desktop */}

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-sm font-medium text-[#1d1d1f] transition dark:text-[#f5f5f7]"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full dark:bg-indigo-400" />
            </a>
          ))}
        </nav>

        {/* Right */}

        <div className="flex items-center gap-4">

          <ThemeToggle />

          <a
            href="#contact"
            className="hidden rounded-full bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-600 md:block dark:bg-white dark:text-[#1d1d1f] dark:hover:bg-indigo-400 dark:hover:text-white"
          >
            Let&apos;s Talk
          </a>

          {/* Mobile */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 text-[#1d1d1f] transition hover:bg-black/5 dark:text-[#f5f5f7] dark:hover:bg-white/10 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

      </Container>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="border-t border-[#d2d2d7] bg-[#fbfbfd] dark:border-[#2c2c2e] dark:bg-black md:hidden">
          <div className="flex flex-col gap-2 p-6">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-[#1d1d1f] transition hover:bg-black/5 hover:text-indigo-600 dark:text-[#f5f5f7] dark:hover:bg-white/10 dark:hover:text-indigo-400"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-full bg-[#1d1d1f] py-3 text-center font-medium text-white hover:bg-indigo-600 dark:bg-white dark:text-[#1d1d1f] dark:hover:bg-indigo-400 dark:hover:text-white"
            >
              Let&apos;s Talk
            </a>

          </div>
        </div>
      )}
    </header>
  );
}