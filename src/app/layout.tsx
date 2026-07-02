import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nova Studio | Premium Digital Design Agency",
  description:
    "Nova Studio builds modern websites, digital products and user experiences with Next.js, React, AI and modern web technologies.",
  keywords: [
    "Design Agency",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "UI UX",
    "Web Development",
    "Branding",
    "Portfolio",
    "Digital Agency",
  ],
  authors: [
    {
      name: "Rajesh N",
    },
  ],
  creator: "Rajesh N",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}