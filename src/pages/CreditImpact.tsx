import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import StatGrid from '../components/StatGrid';
import CTASection from '../components/CTASection';
import CreditImpactCalculator from '../components/CreditImpactCalculator';
import { canonical } from '../lib/site';

const stats = [
  { value: '$200k+', label: 'Interest on a 30-yr mortgage at a weak-credit rate.' },
  { value: '$5–10k', label: 'Extra paid per car with weak credit vs. strong credit.' },
  { value: '20%+ APR', label: 'What a thin credit file often pays on cards.' },
];

export default function CreditImpactPage() {
  return (
    <>
      <Head>
        <title>Credit Impact Estimator · Relentless Credit Builder</title>
        <meta name="description" content="See what a weak credit score actually costs you on autos and mortgages, and what a stronger file could hand back." />
        <link rel="canonical" href={canonical('/credit-impact')} />
        <meta property="og:title" content="Credit Impact Estimator · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/credit-impact')} />
      </Head>

      <PageHero
        eyebrow="The Cost Of Credit"
        title={
          <>
            The average person pays <span className="text-green-light">$130,000+</span> in interest over a
            lifetime.
          </>
        }
        description="A big slice of that is the quiet “credit tax” a weaker score adds to every car, credit card, and mortgage. Here's the math, and what a stronger file could hand back to you."
        primaryCta={{ href: '#estimate', label: 'See the math' }}
        secondaryCta={{ href: '/free-consultation', label: 'Stop overpaying — start my review' }}
        note="Illustrative lifetime estimate across mortgage, auto, card, and student debt; individual figures vary widely by lender, balances, rates, and credit profile. Not a quote or an offer."
      />

      <Section tone="muted">
        <StatGrid stats={stats} />
      </Section>

      <Section
        id="estimate"
        eyebrow="Why Credit Matters"
        title="Your score quietly sets your prices."
        description="Adjust the numbers below and watch how a stronger APR changes the monthly payment and total interest."
      >
        <CreditImpactCalculator />
      </Section>

      <Section eyebrow="Educational Videos" title="Watch: Why Credit Can Cost or Save You Thousands" tone="muted">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { tag: 'Auto Loans', title: 'Auto Loan Example', desc: 'A step-by-step walkthrough of how different APRs affect monthly payments on a typical auto loan.' },
            { tag: 'Mortgage Loans', title: 'Mortgage Example', desc: 'How a 2-point difference in mortgage rate can affect your monthly payment and cost over 30 years.' },
            { tag: 'Credit Basics', title: 'Credit Score Basics', desc: 'What goes into a credit score and why it matters to lenders when they review your application.' },
            { tag: 'Credit Basics', title: 'What to Do Before Applying', desc: 'Steps you can take to prepare your credit profile before applying for a loan or funding.' },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl bg-white p-5 shadow-sm shadow-black/5">
              <div className="flex h-28 items-center justify-center rounded-xl bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Coming Soon
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-green">{v.tag}</p>
              <h3 className="mt-1 text-base font-semibold text-navy">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Video content is for educational purposes only. Credit outcomes described in examples are illustrative and not guarantees of results.
        </p>
      </Section>

      <CTASection
        title="Want help reviewing your credit profile?"
        description="Start with a credit and funding review so the Relentless team can understand your goals and recommend a clear next step."
        primaryCta={{ href: '/free-consultation', label: 'Start Your Consultation' }}
        secondaryCta={{ href: '/contact', label: 'Contact Us' }}
      />
    </>
  );
}
