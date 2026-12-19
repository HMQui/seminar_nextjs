import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin", "vietnamese"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: { default: "Next.js — Seminar giới thiệu", template: "%s | Next.js Seminar" },
  description: "Tìm hiểu Next.js: render, routing, Server Components và những gì framework này làm giúp bạn.",
};

const links = [
  ["/#why", "Vì sao"],
  ["/#rendering", "Render"],
  ["/#router", "Router"],
  ["/#components", "Components"],
  ["/#features", "Tính năng"],
  ["/#when", "Khi nào dùng"],
  ["/benchmark", "Số đo"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-white text-sm font-black text-black">N</span>
              Next.js Seminar
            </Link>
            <div className="hidden gap-6 text-sm text-neutral-400 md:flex">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="transition hover:text-white">{label}</Link>
              ))}
            </div>
            <Link href="/demos" className="rounded-md bg-white px-4 py-1.5 text-sm font-semibold text-black transition hover:bg-[#ccc]">
              Demo trực tiếp
            </Link>
          </nav>
        </header>
        {children}
        <footer className="mt-24 border-t border-white/10 py-10 text-center text-sm text-neutral-500">
          Seminar Next.js · Tài liệu:{" "}
          <a className="underline hover:text-white" href="https://nextjs.org/docs">nextjs.org/docs</a> ·{" "}
          <a className="underline hover:text-white" href="https://nextjs.org/learn">nextjs.org/learn</a>
        </footer>
      </body>
    </html>
  );
}
