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
    <header
      className="
      fixed inset-x-0 top-0 z-50
      border-b
      border-slate-200/70
      bg-white/80
      backdrop-blur-xl
      transition-all duration-300

      dark:border-slate-800/80
      dark:bg-[#050816]/80
    "
    >
      <Container className="flex h-20 items-center justify-between">

        {/* Logo */}

        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          Nova
          <span className="text-indigo-600">Studio</span>
        </Link>

        {/* Desktop */}

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
              text-sm
              font-medium
              text-slate-700
              transition

              hover:text-indigo-600

              dark:text-slate-300
              dark:hover:text-white
            "
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right */}

        <div className="flex items-center gap-4">

          <ThemeToggle />

          <a
            href="#contact"
            className="
            hidden
            rounded-xl
            bg-indigo-600
            px-6
            py-3
            text-sm
            font-semibold
            text-white
            transition-all

            hover:scale-105
            hover:bg-indigo-700

            md:block
          "
          >
            Let's Talk
          </a>

          {/* Mobile */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
            rounded-xl
            p-2
            text-slate-700
            transition

            hover:bg-slate-100

            dark:text-white
            dark:hover:bg-slate-800

            md:hidden
          "
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

      </Container>

      {/* Mobile Menu */}

      {menuOpen && (
        <div
          className="
          border-t
          border-slate-200
          bg-white

          dark:border-slate-800
          dark:bg-[#050816]

          md:hidden
        "
        >
          <div className="flex flex-col gap-2 p-6">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="
                rounded-xl
                px-3
                py-3

                text-slate-700
                transition

                hover:bg-slate-100
                hover:text-indigo-600

                dark:text-slate-300
                dark:hover:bg-slate-900
                dark:hover:text-white
              "
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="
              mt-3
              rounded-xl
              bg-indigo-600
              py-3
              text-center
              font-semibold
              text-white

              hover:bg-indigo-700
            "
            >
              Let's Talk
            </a>

          </div>
        </div>
      )}
    </header>
  );
}