import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import StepList from '../components/StepList';
import StatGrid from '../components/StatGrid';
import CTASection from '../components/CTASection';
import { canonical } from '../lib/site';

const requirements = [
  { title: 'No derogatory marks', desc: 'No collections, charge-offs, or recent late payments.' },
  { title: '2+ years of history', desc: 'Enough age for lenders to read a real track record.' },
  { title: 'A personal card, $3k+ limit', desc: 'At least one true revolving line in good standing.' },
  { title: 'Utilization 30% or less', desc: 'Under 15% is ideal.' },
  { title: 'A healthy mix of credit', desc: 'Revolving and installment, not just one type.' },
  { title: '4+ accounts', desc: 'A few seasoned, primary accounts reporting.' },
];

const opportunities = [
  { tag: 'Working capital', title: 'Business Line of Credit', desc: 'Flexible capital you draw as needed and only pay for what you use, ideal for cash-flow swings.' },
  { tag: 'A defined growth move', title: 'Term Loans', desc: 'A lump sum repaid on a set schedule, built for a specific, plannable investment in the business.' },
  { tag: 'Lower payments', title: 'SBA-Style Loans', desc: 'Longer terms and competitive structures for qualified businesses that meet the program criteria.' },
  { tag: 'Assets & tools', title: 'Equipment Financing', desc: 'The equipment itself secures the loan, so approval leans on the asset as much as the profile.' },
  { tag: 'Short-term runway', title: '0% Intro Business Cards', desc: 'Stacked strategically, intro-APR windows can fund near-term moves with no interest if managed well.' },
  { tag: 'Fast, sales-backed', title: 'Revenue-Based Funding', desc: 'Advances repaid from a slice of future revenue, with speed and access traded for cost.' },
];

const pathSteps = [
  { title: 'Assess', description: 'A full read of your personal and business credit, so we map exactly what lenders see today.' },
  { title: 'Position', description: 'Challenge inaccuracies, optimize utilization, and structure the profile so it prices better.' },
  { title: 'Prepare', description: 'Organize the entity, statements, and documents underwriting asks for, before they ask.' },
  { title: 'Connect', description: 'Time applications to the positioned profile and target the programs that fit your goal.' },
];

const stats = [
  { value: '$135K', label: 'Average client funding amount.' },
  { value: '0% APR', label: 'For 12–18 months on qualifying offers.' },
  { value: '$0', label: 'To explore your options with us.' },
];

export default function BusinessFundingPage() {
  return (
    <>
      <Head>
        <title>Business Funding Readiness · Relentless Credit Builder</title>
        <meta name="description" content="Position your personal and business credit profile to qualify for stronger business funding terms." />
        <link rel="canonical" href={canonical('/business-funding')} />
        <meta property="og:title" content="Business Funding Readiness · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/business-funding')} />
      </Head>

      <PageHero
        eyebrow="Business Funding Readiness"
        title={
          <>
            Your credit isn&apos;t a score. <span className="text-green-light">It&apos;s capital waiting to be used.</span>
          </>
        }
        description="Lenders price risk. When your personal and business profiles are positioned the right way, the same business qualifies for more money, at better terms. Relentless gets you lender-ready before you ever apply."
        primaryCta={{ href: '/apply', label: 'Build My Funding Plan' }}
        secondaryCta={{ href: '#funding-options', label: 'See the Funding Options' }}
      >
        <div className="mt-10">
          <StatGrid stats={stats} />
        </div>
      </PageHero>

      <Section eyebrow="Our Mission" title="Pathways to prosperity for every business owner." description="At Relentless, we're dedicated to empowering individuals and entrepreneurs by optimizing their credit profiles to unlock real opportunities for business growth. We're the trusted partner from startup to established enterprise.">
        <div className="mx-auto max-w-3xl rounded-2xl bg-slate-50 p-8 text-center text-sm text-slate-500">
          Average client outcome, not an offer of credit or a guarantee of approval. Results vary by profile,
          and no business-income docs are required in most cases.
        </div>
      </Section>

      <Section eyebrow="Do You Qualify?" title="The funding requirements." tone="muted" description="These are the targets that unlock the strongest 0% offers. Hit them and you're positioned to get funded.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {requirements.map((r) => (
            <div key={r.title} className="rounded-2xl bg-white p-6 shadow-sm shadow-black/5">
              <h3 className="text-base font-semibold text-navy">{r.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-black/10 bg-white p-6 text-sm text-slate-600">
          <p className="font-semibold text-navy">Good to know</p>
          <ul className="mt-2 space-y-2">
            <li>If you&apos;re missing age history or a high-limit card, a <strong>tradeline</strong> can fill the gap.</li>
            <li>Lenders want <strong>real primary accounts</strong>, not just tradelines. A 700+ score built only on added tradelines isn&apos;t ideal.</li>
          </ul>
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-navy p-8 text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-wide text-green-light">Don&apos;t qualify yet?</p>
          <h3 className="mt-2 text-xl font-bold">Start with Credit Repair &amp; Building.</h3>
          <p className="mt-2 text-sm text-white/70">
            We remove negative accounts and add positive, primary ones to hit these requirements. Many clients
            get funding-ready as fast as 30 to 90 days after starting the program.
          </p>
          <Link to="/credit-repair" className="btn-primary mt-5">Start with Credit Repair</Link>
        </div>
      </Section>

      <Section id="funding-options" eyebrow="The Opportunities" title="Six ways businesses actually get funded." description="Different goals call for different capital. We help you target the ones your profile is positioned to win.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((o) => (
            <div key={o.title} className="rounded-2xl bg-white p-6 shadow-sm shadow-black/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green">{o.tag}</p>
              <h3 className="mt-2 text-lg font-semibold text-navy">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{o.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Availability, structures, and terms vary by lender and program. Relentless Credit Builder is not a lender and does not issue funding.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/apply" className="btn-primary">Build my funding plan</Link>
          <Link to="/contact" className="btn-secondary border-black/10 text-navy">Talk it through</Link>
        </div>
      </Section>

      <Section eyebrow="Ready to apply?" title="Apply for personal & business funding." tone="muted" description="When your profile is positioned, take the next step with Unified Impact Group, our dedicated funding partner.">
        <div className="text-center">
          <a
            href="https://unifiedimpactgroup.com/xavier"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Apply with Unified Impact Group
          </a>
        </div>
      </Section>

      <Section eyebrow="The Relentless Path" title="From profile to funded. Positioned, not rushed.">
        <StepList steps={pathSteps} />
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-900">
          <p className="font-semibold uppercase tracking-wide text-amber-700">Compliance Notice</p>
          <p className="mt-2">
            <strong>Relentless Credit Builder is not a lender, broker, or funding source</strong> and does not
            guarantee funding, approvals, rates, or terms. Funding outcomes depend on lender criteria, credit
            profile, income, revenue, business history, documentation, and other factors outside our control.
            Our role is to help you review and prepare your profile.
          </p>
        </div>
      </Section>

      <CTASection
        title="Ready to turn your credit into capital?"
        description="Start with a no-obligation consultation. We'll review your personal and business profile and map the next step toward funding."
        primaryCta={{ href: '/apply', label: 'Build My Funding Plan' }}
        secondaryCta={{ href: '/how-it-works', label: 'See How It Works' }}
      />
    </>
  );
}
