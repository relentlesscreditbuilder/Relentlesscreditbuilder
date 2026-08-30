"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/credit-repair", label: "Credit Repair" },
  { href: "/business-funding", label: "Business Funding" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/results", label: "Results" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur">
      <div className="container-page flex h-18 items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="Relentless Credit Builder" width={36} height={36} />
          <span className="text-base font-bold leading-tight text-navy">
            Relentless
            <br className="hidden sm:block" /> Credit Builder
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy/70 transition hover:text-green"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/free-consultation" className="text-sm font-semibold text-navy/80 hover:text-green">
            Free Review
          </Link>
          <Link href="/apply" className="btn-primary text-sm">
            Fix My Credit Now
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-navy"></span>
            <span className="block h-0.5 w-5 bg-navy"></span>
            <span className="block h-0.5 w-5 bg-navy"></span>
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy/80 hover:bg-black/5"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 px-3 pb-1">
              <Link
                href="/free-consultation"
                className="btn-secondary border-black/10 text-navy text-sm"
                onClick={() => setOpen(false)}
              >
                Free Review
              </Link>
              <Link href="/apply" className="btn-primary text-sm" onClick={() => setOpen(false)}>
                Fix My Credit Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
