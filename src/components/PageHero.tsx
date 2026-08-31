import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

type CTA = { href: string; label: string };

function CtaLink({ cta, variant }: { cta: CTA; variant: 'primary' | 'secondary' }) {
  if (cta.href.startsWith('#')) {
    return (
      <a href={cta.href} className={variant === 'primary' ? 'btn-primary' : 'btn-secondary text-white'}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link to={cta.href} className={variant === 'primary' ? 'btn-primary' : 'btn-secondary text-white'}>
      {cta.label}
    </Link>
  );
}

export default function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  note,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  primaryCta?: CTA;
  secondaryCta?: CTA;
  note?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 20%, rgba(34,197,94,0.35), transparent 45%), radial-gradient(circle at 85% 0%, rgba(34,197,94,0.2), transparent 40%)',
        }}
      />
      <div className="container-page relative py-20 md:py-28">
        {eyebrow && <p className="badge">{eyebrow}</p>}
        <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{description}</p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="mt-9 flex flex-wrap gap-4">
            {primaryCta && <CtaLink cta={primaryCta} variant="primary" />}
            {secondaryCta && <CtaLink cta={secondaryCta} variant="secondary" />}
          </div>
        )}
        {note && <p className="mt-5 text-sm text-white/50">{note}</p>}
        {children}
      </div>
    </section>
  );
}
