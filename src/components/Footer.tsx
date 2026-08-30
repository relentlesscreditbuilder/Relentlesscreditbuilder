import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Services",
    links: [
      { href: "/credit-repair", label: "Credit Repair" },
      { href: "/business-funding", label: "Business Funding" },
      { href: "/the-method", label: "The Relentless Method" },
      { href: "/credit-impact", label: "Credit Impact Estimator" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/results", label: "Client Results" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Get Started",
    links: [
      { href: "/free-consultation", label: "Free Consultation" },
      { href: "/apply", label: "Client Intake" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white/70">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="Relentless Credit Builder" width={34} height={34} />
            <span className="text-lg font-bold text-white">Relentless Credit Builder</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Tri-bureau credit audits, disciplined disputes, and funding-readiness guidance.
            Tampa-based, working with clients nationwide.
          </p>
          <p className="mt-4 text-sm text-white/50">Tampa, FL · Serving clients nationwide, remote</p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">{col.title}</h4>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-green-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Relentless Credit Builder. All rights reserved.</p>
          <p className="max-w-3xl leading-relaxed">
            Relentless Credit Builder does not guarantee specific score increases, item removals, or loan
            approvals, and is not a lender, broker, or funding source. Under the Credit Repair Organizations
            Act (CROA), you have the right to a written contract and to cancel within three business days.
            Individual results vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
