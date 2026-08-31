import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import CTASection from '../components/CTASection';
import { canonical } from '../lib/site';

const principles = [
  { title: 'Transparency', desc: 'No overpromising. No guaranteed-results claims. Honest conversations about what\'s possible.' },
  { title: 'Education First', desc: 'Clients understand what\'s happening and why, not just what action is being taken.' },
  { title: 'Process-Driven', desc: 'A structured, organized approach rather than reactive or sporadic dispute filing.' },
  { title: 'Commitment', desc: 'The team is as invested in your progress as you are.' },
];

const toolkit = [
  { title: 'FCRA-aligned', desc: 'Disputes follow the Fair Credit Reporting Act process. Everything is documented, timed, and properly filed.' },
  { title: 'Tri-bureau review', desc: 'Every engagement begins with Experian, Equifax, and TransUnion pulled and read line-by-line.' },
  { title: 'Confidential by default', desc: 'Reports and personal details are kept private. Nothing leaves the file without a reason.' },
  { title: '60-day cadence', desc: 'Dispute waves run on a structured 30–60 day rhythm so progress is visible, not vague.' },
  { title: 'No upfront credit pull', desc: 'The first review uses what you provide. Your file is not touched before there\'s a plan.' },
  { title: 'Built in Tampa, FL', desc: 'Headquartered on the Gulf coast. Working with clients across Florida and remotely nationwide.' },
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About · Relentless Credit Builder</title>
        <meta name="description" content="Built for people ready for a financial comeback. Meet the founder and the principles behind Relentless Credit Builder." />
        <link rel="canonical" href={canonical('/about')} />
        <meta property="og:title" content="About · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/about')} />
      </Head>

      <PageHero
        eyebrow="Tampa, Florida · Est. 2025"
        title="Built for people ready for a financial comeback."
        description="Relentless Credit Builder was created to help people stop feeling stuck. Understand their credit, take organized steps, and move toward stronger financial opportunities."
        primaryCta={{ href: '/free-consultation', label: 'Start Your Consultation' }}
        secondaryCta={{ href: '/contact', label: 'Talk to Us' }}
      />

      <Section tone="muted">
        <blockquote className="mx-auto max-w-2xl text-center text-xl font-medium italic text-navy">
          &ldquo;Risk comes from not knowing what you&apos;re doing.&rdquo;
        </blockquote>
      </Section>

      <Section eyebrow="The Story" title="Why Relentless Credit Builder Exists">
        <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[220px_1fr]">
          <img src="/founder.jpg" alt="Xavier, Founder of Relentless Credit Builder" width={300} height={360} className="mx-auto h-56 w-56 rounded-3xl object-cover md:h-full md:w-full" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-green">Xavier</p>
            <p className="text-sm text-slate-500">Founder, Relentless Credit Builder</p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Too many people feel stuck when it comes to their credit. They don&apos;t know what&apos;s on
              their report, why their score is what it is, or what they can do about it. That confusion costs
              them in loan approvals, interest rates, and opportunities they didn&apos;t even know they were
              missing.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Relentless Credit Builder was built to change that. By providing transparent review, clear
              education, and organized dispute support, the goal is to give every client a real understanding
              of their credit situation, and a real path forward.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              The name &ldquo;Relentless&rdquo; reflects the mindset behind the brand: consistent, persistent
              progress. Credit repair and profile building take time. Results don&apos;t always come quickly.
              But the clients who stick to the plan and work through the process are the ones who see their
              situation improve.
            </p>
            <blockquote className="mt-6 border-l-4 border-green pl-4 italic text-slate-700">
              &ldquo;I want every client to walk away with a real understanding of their credit. Not just a
              list of things that happened, but why it matters and what to do next.&rdquo;
            </blockquote>
          </div>
        </div>
      </Section>

      <Section eyebrow="What We Stand For" title="The principles behind every file." tone="muted" description="Four commitments that shape how Relentless works on every report, every dispute, every call.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.title} className="rounded-2xl bg-white p-6 text-center shadow-sm shadow-black/5">
              <h3 className="text-lg font-semibold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Built in Tampa · Working Nationwide" title="Built on the bureaus, the tools, and the discipline lenders read." description="Every file is reviewed against the same financial standards underwriters use.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {toolkit.map((t) => (
            <div key={t.title} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5">
              <h3 className="text-base font-semibold text-navy">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" eyebrow="Based in Tampa" title="Serving Clients Locally and Remotely">
        <div className="mx-auto grid max-w-3xl gap-6 rounded-2xl bg-white p-8 text-center shadow-sm shadow-black/5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Location</p>
            <p className="mt-1 font-semibold text-navy">Tampa, Florida</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Service Area</p>
            <p className="mt-1 font-semibold text-navy">Nationwide (Remote)</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Contact</p>
            <p className="mt-1 font-semibold text-navy">Via application or contact form</p>
          </div>
        </div>
      </Section>

      <CTASection
        title="Ready to Work with Relentless?"
        description="Start with a consultation and let's review your situation together."
        primaryCta={{ href: '/free-consultation', label: 'Start Your Consultation' }}
        secondaryCta={{ href: '/contact', label: 'Contact Us' }}
      />
    </>
  );
}
