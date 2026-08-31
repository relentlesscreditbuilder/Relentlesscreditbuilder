import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import StepList from '../components/StepList';
import CTASection from '../components/CTASection';
import { canonical } from '../lib/site';

const damagedItems = [
  { title: 'Collections', desc: "Sold and resold debt that's often past the legal reporting window, or that the collector may not be able to validate when it's challenged." },
  { title: 'Charge-offs', desc: 'Accounts written off by a creditor that may contain reporting errors or mismatched account details.' },
  { title: 'Late payments', desc: 'Payments that may be mis-coded by the furnisher, or that fall outside accurate reporting timelines.' },
  { title: 'High utilization', desc: 'Balances relative to limits that quietly weigh down a score even when payments are current.' },
  { title: 'Hard inquiries', desc: 'Inquiries outside the standard rate-shopping window that may be challengeable.' },
  { title: 'Public records', desc: 'Judgments, liens, or other records that require accuracy and standing to remain reportable.' },
];

const planSteps = [
  { title: 'Tri-bureau audit', description: 'All three reports read line by line, every item categorized.' },
  { title: 'Dispute strategy', description: "A custom playbook that sets what's disputed, against whom, and in what order." },
  { title: 'Challenge & track', description: 'Letters filed against bureaus and furnishers; every response logged.' },
  { title: 'Rebuild & position', description: 'Utilization, mix, and seasoning guidance to help position the profile for stronger financial conversations.' },
];

const readyItems = [
  'Recent credit reports (or access to pull them)',
  'Government-issued photo ID',
  'Proof of current address',
  'Any dispute response letters received',
  'Statements for items you want reviewed',
  'A short summary of your goals',
];

export default function CreditRepairPage() {
  return (
    <>
      <Head>
        <title>Credit Repair Support · Relentless Credit Builder</title>
        <meta name="description" content="Tri-bureau credit repair: audit, dispute, and rebuild your file with a disciplined, tracked process." />
        <link rel="canonical" href={canonical('/credit-repair')} />
        <meta property="og:title" content="Credit Repair Support · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/credit-repair')} />
      </Head>

      <PageHero
        eyebrow="Tri-Bureau Credit Repair"
        title={
          <>
            Bad credit is not permanent. <span className="text-green-light">It&apos;s a system you can repair.</span>
          </>
        }
        description="Relentless reviews all three bureaus, identifies questionable or inconsistent reporting, builds a dispute strategy, and tracks the process from audit to response, so you can move toward stronger financial conversations with a cleaner profile."
        primaryCta={{ href: '/apply', label: 'Start Your Audit' }}
        secondaryCta={{ href: '/credit-impact', label: "See what it's costing you" }}
        note="Free 15-minute review · No credit pull to start · No obligation"
      />

      <Section eyebrow="What's On A Damaged File" title="Six things that can quietly hold your score back." tone="muted">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {damagedItems.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm shadow-black/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green">Challengeable</p>
              <h3 className="mt-2 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Impact levels are educational estimates, not guaranteed score changes. Individual results vary, and disputes do not guarantee removal. Items may be verified as accurate.
        </p>
      </Section>

      <Section eyebrow="The Relentless Plan" title="Four movements. One disciplined sequence.">
        <StepList steps={planSteps} />
        <p className="mt-8 text-center text-sm text-slate-500">
          Every file is different. We focus on the process. Outcomes depend on file contents and bureau responses, and are not guaranteed.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link to="/apply" className="btn-primary">Start your free audit</Link>
          <Link to="/contact" className="btn-secondary border-black/10 text-navy">Ask a question first</Link>
        </div>
      </Section>

      <Section eyebrow="What To Have Ready" title="A few things to get started." tone="muted">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm shadow-black/5">
          <ul className="grid gap-3 sm:grid-cols-2">
            {readyItems.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <strong>Never share</strong> your bank logins or account passwords. We never request those.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/apply" className="btn-primary">Start your audit</Link>
          <Link to="/contact" className="btn-secondary border-black/10 text-navy">Talk to the team</Link>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-900">
          <p className="font-semibold uppercase tracking-wide text-amber-700">Compliance Notice</p>
          <p className="mt-2">
            <strong>Relentless Credit Builder does not guarantee</strong> specific score increases, item
            removals, or loan approvals. We do not charge advance fees before services are performed. Under
            the <strong>Credit Repair Organizations Act (CROA)</strong>, you have the right to a written
            contract, to cancel within three business days, and to a complete description of services.
          </p>
        </div>
      </Section>

      <Section eyebrow="Illustrative Scenarios" title="What a stronger profile can help prepare you for." tone="muted" description="These are illustrative, educational scenarios, not guarantees or testimonials.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: 'Auto financing readiness', focus: ['Collections reviewed', 'Utilization lowered', 'Reporting errors challenged'], outcome: 'Better prepared for auto-financing conversations.' },
            { title: 'Mortgage preparation', focus: ['Outdated lates challenged', 'Inquiries reviewed', 'Balances reorganized'], outcome: 'A more organized runway before talking with a lender.' },
            { title: 'Business funding readiness', focus: ['Personal credit positioned', 'Utilization under control', 'Business basics organized'], outcome: 'Better positioned for the funding conversation.' },
          ].map((s) => (
            <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm shadow-black/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green">Illustrative</p>
              <h3 className="mt-2 text-lg font-semibold text-navy">{s.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {s.focus.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-medium text-navy">{s.outcome}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Illustrative, educational scenarios only. These are not guarantees, testimonials, or real client outcomes. Individual results vary, and disputes do not guarantee removal of any item.
        </p>
      </Section>

      <CTASection
        title="Ready to review your credit profile?"
        description="Start with a free 15-minute review. No obligation, no credit pull to start, and a clear next step."
        primaryCta={{ href: '/apply', label: 'Start Your Audit' }}
        secondaryCta={{ href: '/contact', label: 'Contact Us' }}
      />
    </>
  );
}
