import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Nova Studio | Creative Design Agency",
  description:
    "Nova Studio helps startups and businesses build modern digital experiences through UI/UX design, web development, branding, and product strategy.",
  keywords: [
    "Design Agency",
    "UI UX",
    "Next.js",
    "Web Design",
    "Branding",
    "Creative Studio",
  ],
  authors: [{ name: "Rajesh" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans bg-white text-slate-900`}>
        {children}
      </body>
    </html>
  );
}