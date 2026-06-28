"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#unterschied", label: "Unterschied" },
  { href: "/#fuer-wen", label: "Für wen" },
  { href: "/#ueber-uns", label: "Über uns" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/95 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "bg-navy-900/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-6 md:py-4">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-display text-lg md:text-xl font-semibold text-gold-300">
            Immobilienservice
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-navy-200">
            Starnberg &amp; Umgebung
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy-100 hover:text-gold-300 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-white hover:text-gold-300 transition-colors"
          >
            <PhoneIcon className="h-4 w-4 text-gold-300" />
            {site.phone}
          </a>
          <Link
            href="/#kontakt"
            className="rounded-lg bg-gold-500 px-5 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/25 transition-all"
          >
            Jetzt anfragen
          </Link>
        </div>

        {/* Mobile: phone is always reachable */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={site.phoneHref}
            aria-label="Anrufen"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 text-navy-900"
          >
            <PhoneIcon className="h-4 w-4" />
          </a>
          <button
            className="flex flex-col gap-1.5 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menü öffnen"
          >
            <span
              className={`block h-0.5 w-6 bg-white transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-navy-900 border-t border-white/10 px-5 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-base font-medium text-navy-100 hover:text-gold-300"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#kontakt"
            className="block rounded-lg bg-gold-500 px-5 py-3 text-center text-base font-semibold text-navy-900 hover:bg-gold-400"
            onClick={() => setMobileOpen(false)}
          >
            Jetzt anfragen
          </Link>
        </div>
      )}
    </header>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
