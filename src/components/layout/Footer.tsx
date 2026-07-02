import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { ArrowUpRight, Mail } from "lucide-react";

const footerLinks = {
  Studio: [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Contact", href: "#contact" },
  ],
  Company: [
    { name: "About", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Press Kit", href: "#" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
};

const socials = ["Twitter", "LinkedIn", "Instagram", "GitHub"];

export default function Footer() {
  return (
    <footer className="border-t border-[#d2d2d7] bg-[#fbfbfd] transition-colors duration-300 dark:border-[#2c2c2e] dark:bg-black">
      <Container className="py-20">

        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">

          {/* Brand */}

          <Reveal className="max-w-sm">

            <Link
              href="/"
              className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]"
            >
              Nova
              <span className="text-indigo-600 dark:text-indigo-400">Studio</span>
            </Link>

            <p className="mt-5 text-sm leading-6 text-[#6e6e73] dark:text-[#86868b]">
              We help startups and businesses create modern websites,
              beautiful user interfaces and memorable digital products.
            </p>

            <a
              href="mailto:hello@novastudio.com"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1d1d1f] transition hover:text-indigo-600 dark:text-[#f5f5f7] dark:hover:text-indigo-400"
            >
              <Mail size={16} />
              hello@novastudio.com
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              {socials.map((label) => (
                <a
                  key={label}
                  href="#"
                  className="text-sm text-[#6e6e73] transition hover:text-indigo-600 dark:text-[#86868b] dark:hover:text-indigo-400"
                >
                  {label}
                </a>
              ))}
            </div>

          </Reveal>

          {/* Link columns */}

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([section, links], index) => (
              <Reveal key={section} delay={index * 80}>

                <h4 className="text-sm font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {section}
                </h4>

                <ul className="mt-5 space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-[#6e6e73] transition hover:text-indigo-600 dark:text-[#86868b] dark:hover:text-indigo-400"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>

              </Reveal>
            ))}
          </div>

        </div>

        {/* CTA strip */}

        <Reveal delay={160}>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#d2d2d7] bg-white p-8 sm:flex-row sm:items-center dark:border-[#2c2c2e] dark:bg-[#1d1d1f]">

          <div>
            <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
              Have a project in mind?
            </h3>
            <p className="mt-1 text-sm text-[#6e6e73] dark:text-[#86868b]">
              Let&apos;s talk about how we can help you build it.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-600 dark:bg-white dark:text-[#1d1d1f] dark:hover:bg-indigo-400 dark:hover:text-white"
          >
            Get in Touch
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

        </div>
        </Reveal>

        {/* Bottom bar */}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#d2d2d7] pt-8 text-sm text-[#6e6e73] sm:flex-row dark:border-[#2c2c2e] dark:text-[#86868b]">

          <p>&copy; {new Date().getFullYear()} NovaStudio. All rights reserved.</p>

          <p>Designed &amp; built in Chennai, India.</p>

        </div>

      </Container>
    </footer>
  );
}