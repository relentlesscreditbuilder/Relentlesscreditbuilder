import { Link } from 'react-router-dom';

export default function CTASection({
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  title: string;
  description?: string;
  primaryCta: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
}) {
  return (
    <section className="bg-navy py-16 text-white md:py-20">
      <div className="container-page flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        {description && <p className="max-w-xl text-white/70">{description}</p>}
        <div className="flex flex-wrap justify-center gap-4">
          <Link to={primaryCta.href} className="btn-primary">
            {primaryCta.label}
          </Link>
          {secondaryCta && (
            <Link to={secondaryCta.href} className="btn-secondary text-white">
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
