import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import StatGrid from '../components/StatGrid';
import CTASection from '../components/CTASection';
import { canonical } from '../lib/site';

const stats = [
  { value: '1,000+', label: 'Negative items deleted across client files.' },
  { value: '+200 pts', label: 'Example single-bureau jump on a fully worked file.*' },
  { value: '3', label: 'Bureaus challenged at once, every round.' },
];

const sampleCards = [
  { name: 'Sample Client A', detail: 'Started in the low 500s across all three bureaus.', change: '+120 avg. points', deletions: '40+ items deleted' },
  { name: 'Sample Client B', detail: 'Started with multiple collections and charge-offs.', change: '+110 avg. points', deletions: '25+ items deleted' },
  { name: 'Sample Client C', detail: 'Started with thin file and high utilization.', change: '+90 avg. points', deletions: '15+ items deleted' },
];

export default function ResultsPage() {
  return (
    <>
      <Head>
        <title>Client Results · Relentless Credit Builder</title>
        <meta name="description" content="Score movement and deletions from client files, tracked across all three bureaus." />
        <link rel="canonical" href={canonical('/results')} />
        <meta property="og:title" content="Client Results · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/results')} />
      </Head>

      <PageHero
        eyebrow="Client Results"
        title="The results speak for themselves."
        description="Score movement and deletions from client files, tracked through tri-bureau monitoring. Names and details are redacted or replaced with sample placeholders to protect client privacy."
        primaryCta={{ href: '/apply', label: 'Fix My Credit' }}
        secondaryCta={{ href: '/how-it-works', label: 'See How We Do It' }}
        note="*Illustrative maximum based on program design; individual results vary and are not guaranteed."
      />

      <Section tone="muted">
        <StatGrid stats={stats} />
      </Section>

      <Section eyebrow="Client Stories" title="Every journey starts somewhere different." description="Each card shows an example of where a file might start, and the kind of progress a disciplined dispute process is designed to produce.">
        <div className="grid gap-6 md:grid-cols-3">
          {sampleCards.map((c) => (
            <div key={c.name} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green">Illustrative Example</p>
              <h3 className="mt-2 text-lg font-semibold text-navy">{c.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.detail}</p>
              <div className="mt-4 flex items-center justify-between text-sm font-semibold">
                <span className="text-green">{c.change}</span>
                <span className="text-navy">{c.deletions}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          These sample cards are illustrative placeholders, not real client testimonials. Real, verified
          client results with written permission are added here as they become available. Individual results
          vary based on file contents and bureau responses — no specific outcome, score increase, or deletion
          is guaranteed.
        </p>
      </Section>

      <Section eyebrow="How we publish results" title="Real, verified, and consented — always." tone="muted">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-sm shadow-black/5">
          <p className="text-sm leading-relaxed text-slate-600">
            When we publish a client outcome, it comes from a real, consenting client, verified before it goes
            live, with personal and account details redacted. We do not invent numbers or use stock testimonials.
            Individual results vary based on file contents and bureau responses — no specific outcome, score
            increase, or deletion is guaranteed.
          </p>
        </div>
      </Section>

      <CTASection
        title="Your file could be next."
        description="Start with a free 15-minute review. We'll read your reports, show you what's challengeable, and lay out the plan — no pressure, no upfront credit pull."
        primaryCta={{ href: '/apply', label: 'Fix My Credit' }}
        secondaryCta={{ href: '/free-consultation', label: 'Start a Credit Review' }}
      />
    </>
  );
}
