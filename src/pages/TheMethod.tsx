import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import CTASection from '../components/CTASection';
import { canonical } from '../lib/site';

const phases = [
  { window: 'Days 1–14', title: 'Audit', desc: 'Three-bureau review, item by item. Every inaccurate, outdated, or unverifiable line flagged, and the baseline set.' },
  { window: 'Days 15–45', title: 'Challenge', desc: 'A structured 30–60 day dispute cadence against bureaus and furnishers, tracked, escalated, and repeated until items move.' },
  { window: 'Days 46–60+', title: 'Rebuild', desc: 'Personal and business credit positioned for funding: auto, mortgage, and business lines, ready when you are.' },
];

const audiences = [
  { title: 'Trucking & Logistics', desc: 'Fuel cards, equipment loans, and your own authority are all gated by credit. We position the file before you finance the next truck.' },
  { title: 'Real Estate Investors', desc: 'DSCR and conventional lenders price you by score. A clean profile is the difference between a 7% and a 9% note.' },
  { title: 'Contractors & Trades', desc: 'Net-30 vendor lines and equipment leases need business credit built the right way, so we set the foundation first.' },
  { title: 'Healthcare Pros', desc: 'High income, thin or damaged file. We clean it so practice loans and mortgages clear underwriting.' },
  { title: 'Startups & E-commerce', desc: 'Funding underwriters approve the profile before the person. We get personal + business credit lender-ready.' },
  { title: 'Self-Employed · 1099', desc: 'No W-2 makes lenders nervous. Strong credit does the talking when income is hard to document.' },
];

export default function TheMethodPage() {
  return (
    <>
      <Head>
        <title>The Relentless Method · Relentless Credit Builder</title>
        <meta name="description" content="A documented 60-day plan: audit, dispute, rebuild — run the same disciplined way for every file." />
        <link rel="canonical" href={canonical('/the-method')} />
        <meta property="og:title" content="The Relentless Method · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/the-method')} />
      </Head>

      <PageHero
        eyebrow="The Relentless Method"
        title="One disciplined method. Audit, dispute, rebuild."
        description="A documented 60-day plan, run the same disciplined way for every file. No shortcuts, no guesswork. You watch the score move; we handle the work."
        primaryCta={{ href: '/apply', label: 'Start Your Audit' }}
        secondaryCta={{ href: '/how-it-works', label: 'See the step-by-step' }}
      />

      <Section eyebrow="Three Phases · 60 Days" title="Audit what's on your report. Build what isn't.">
        <div className="grid gap-6 md:grid-cols-3">
          {phases.map((phase) => (
            <div key={phase.title} className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm shadow-black/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green">{phase.window}</p>
              <h3 className="mt-2 text-2xl font-bold text-navy">{phase.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{phase.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="From the Founder · Who We Help" title="Credit isn't one-size-fits-all." tone="muted" description="The plan for a trucker isn't the plan for a realtor. Here's how the work changes depending on who you are and what you're building toward.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-2xl bg-white p-6 shadow-sm shadow-black/5">
              <h3 className="text-base font-semibold text-navy">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.desc}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-6 rounded-3xl bg-navy p-8 text-center text-white sm:flex-row sm:text-left">
          <img src="/founder.jpg" alt="Xavier, founder of Relentless Credit Builder" width={120} height={120} className="h-28 w-28 shrink-0 rounded-2xl object-cover" />
          <div>
            <blockquote className="italic text-white/90">
              &ldquo;I don&apos;t run the same playbook for everyone. I read your file, your industry, and your goal, then I build the plan around that. That&apos;s the whole difference.&rdquo;
            </blockquote>
            <p className="mt-3 text-sm font-semibold text-green-light">Xavier · The Relentless Founder</p>
          </div>
        </div>
      </Section>

      <CTASection
        title="Ready to start your comeback?"
        description="Start with a 60-day audit. We'll read the file, map the plan, and handle the work."
        primaryCta={{ href: '/apply', label: 'Start Your Audit' }}
        secondaryCta={{ href: '/contact', label: 'Talk to the Team' }}
      />
    </>
  );
}
