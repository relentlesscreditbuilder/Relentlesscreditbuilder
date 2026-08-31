import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import StatGrid from '../components/StatGrid';
import StepList from '../components/StepList';
import CTASection from '../components/CTASection';
import FAQ from '../components/FAQ';
import { canonical } from '../lib/site';

const stats = [
  { value: '$1.1T+', label: 'Americans now owe more than $1.1 trillion in credit card debt.', source: 'Federal Reserve' },
  { value: '21%+', label: 'Average credit card interest rate, the highest on record.', source: 'Federal Reserve' },
  { value: '1 in 3', label: 'Credit reports contain an error that can drag your score down.', source: 'Consumer Reports' },
  { value: '90M+', label: 'Americans live with subprime credit below a 670 score.', source: 'Experian' },
];

const steps = [
  {
    title: 'Book a free review',
    description: 'A short, no-pressure call about your goal — no hard credit pull to start.',
  },
  {
    title: 'We review your profile',
    description: "Your credit, and your business profile too if you're exploring funding, read in detail.",
  },
  {
    title: 'You get your plan',
    description: 'A clear first step and a documented path forward, tracked from day one.',
  },
];

const faqs = [
  {
    q: 'Is any of this guaranteed?',
    a: 'No. Relentless Credit Builder does not guarantee specific score increases, item removals, or loan approvals. Outcomes depend on your file and each bureau\'s investigation.',
  },
  {
    q: 'How long does credit repair take?',
    a: 'Timelines vary by file, but bureau investigations typically run 30–45 days per dispute cycle, with most engagements structured around a 60-day rhythm.',
  },
  {
    q: 'Do I need good credit to prepare for funding?',
    a: 'No. Many clients start with credit repair and build toward the profile lenders want to see before applying for business funding.',
  },
  {
    q: 'What happens after I apply?',
    a: 'Your info goes to our secure intake system, the team reviews your file across all three bureaus, and you get a documented plan and access to a client portal.',
  },
  {
    q: 'Does the consultation cost anything?',
    a: 'No. The initial 15-minute review is free, with no obligation and no credit pull required to start.',
  },
];

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Relentless Credit Builder | Repair Credit. Unlock Funding.</title>
        <meta
          name="description"
          content="Relentless Credit Builder audits, disputes, and rebuilds your credit file with a clear, tracked plan — then helps position you for business funding. Tampa-based, working nationwide."
        />
        <link rel="canonical" href={canonical('/')} />
        <meta property="og:title" content="Relentless Credit Builder | Repair Credit. Unlock Funding." />
        <meta
          property="og:description"
          content="Audit, dispute, and rebuild your credit with a clear plan — then get positioned for business funding. Tampa-based, working nationwide."
        />
        <meta property="og:url" content={canonical('/')} />
      </Head>

      <PageHero
        title={
          <>
            Tired of <span className="text-green-light">bad credit</span> holding you back?
          </>
        }
        description="We audit, dispute, and rebuild your file with a clear plan, so you always know what happens next."
        primaryCta={{ href: '/apply', label: 'Fix My Credit Now' }}
        secondaryCta={{ href: '/how-it-works', label: 'See How It Works' }}
        note="No pressure. No obligation. Just a clear next step."
      />

      <Section eyebrow="Why This Is Urgent" title="The numbers behind the stress." tone="muted">
        <StatGrid stats={stats} />
      </Section>

      <Section
        eyebrow="The Real Problem"
        title="Two people. One number between them."
        description="Same paycheck. Same city. The only thing that changed is a credit score, and the life it quietly builds or blocks."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-black/5 bg-slate-50 p-8">
            <p className="badge">Bad Credit · 540 · Poor</p>
            <h3 className="mt-4 text-2xl font-bold text-navy">Marcus</h3>
            <p className="mt-2 text-sm text-slate-600">Same job. Same paycheck. Every door asks for more.</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li><strong className="text-navy">Auto loan —</strong> higher APRs quietly add thousands over the life of the loan.</li>
              <li><strong className="text-navy">Housing —</strong> rejections, bigger deposits, fewer places to call home.</li>
              <li><strong className="text-navy">Credit cards —</strong> denied, low limits, or punishing interest.</li>
              <li><strong className="text-navy">Opportunity —</strong> funding stays out of reach, choices keep shrinking.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-green/20 bg-green/5 p-8">
            <p className="badge">Good Credit · Positioned</p>
            <h3 className="mt-4 text-2xl font-bold text-navy">The Other Path</h3>
            <p className="mt-2 text-sm text-slate-600">You don&apos;t have to live in the red column.</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li><strong className="text-navy">Auto loan —</strong> stronger APRs that keep thousands in your pocket.</li>
              <li><strong className="text-navy">Housing —</strong> smoother approvals and lower deposits.</li>
              <li><strong className="text-navy">Credit cards —</strong> real limits and manageable interest.</li>
              <li><strong className="text-navy">Opportunity —</strong> funding and choices open back up.</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/apply" className="btn-primary">Start moving your number</Link>
          <Link to="/credit-impact" className="btn-secondary border-black/10 text-navy">See the real cost of bad credit</Link>
        </div>
      </Section>

      <Section eyebrow="Where You Start" title="Choose your path, then get a free review." tone="muted" description="Two ways in. Pick the one that fits and we map the rest on a short, no-pressure call.">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm shadow-black/5">
            <p className="text-sm font-semibold uppercase tracking-wide text-green">Credit Repair</p>
            <h3 className="mt-2 text-2xl font-bold text-navy">Clean up the file that&apos;s holding your score back.</h3>
            <p className="mt-3 text-sm text-slate-600">You leave with a clear dispute plan, mapped to your report.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/apply" className="btn-primary text-sm">Repair my credit score</Link>
              <Link to="/credit-repair" className="btn-secondary border-black/10 text-navy text-sm">Learn more</Link>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-sm shadow-black/5">
            <p className="text-sm font-semibold uppercase tracking-wide text-green">Business Funding</p>
            <h3 className="mt-2 text-2xl font-bold text-navy">Position your profile and find the capital to grow.</h3>
            <p className="mt-3 text-sm text-slate-600">You leave with the funding options you&apos;re positioned to win.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/apply" className="btn-primary text-sm">Help me get funding</Link>
              <Link to="/business-funding" className="btn-secondary border-black/10 text-navy text-sm">Learn more</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="How It Works" title="Three steps to a clear plan.">
        <StepList steps={steps} />
        <p className="mt-8 text-center">
          <Link to="/contact" className="text-sm font-semibold text-green hover:underline">
            Prefer to ask a question first?
          </Link>
        </p>
      </Section>

      <Section eyebrow="How We Work" title="The credit repair process." tone="muted" description="Analyze, challenge, and track. It's the disciplined sequence we run on every file to move your score forward.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Analyze & Identify',
              desc: 'We start with a thorough analysis of all three bureau reports to identify the negative items unjustly impacting your score.',
            },
            {
              title: 'Challenge & Dispute',
              desc: "We contest those items with the bureaus and your creditors, backed by evidence. If they can't substantiate a disputed item, they're legally obligated to remove it.",
            },
            {
              title: 'Manage & Track Results',
              desc: 'As you build responsible credit habits, we persistently track and address any new concerns, advocating for your credit health every step of the way.',
            },
          ].map((item, idx) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm shadow-black/5">
              <p className="text-sm font-bold text-green">0{idx + 1}</p>
              <h3 className="mt-2 text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/the-method" className="btn-secondary border-black/10 text-navy">See the full method</Link>
          <Link to="/free-consultation" className="btn-primary">Start with a review</Link>
        </div>
      </Section>

      <Section eyebrow="Client Results" title="Proof, straight from the files." description="Tri-bureau score gauges, confirmed deletions, and the dispute trackers behind them — from the same monitoring our clients use.">
        <div className="mx-auto grid max-w-3xl gap-4 rounded-3xl border border-black/5 bg-slate-50 p-8 text-center">
          <p className="text-4xl font-bold text-green">+221 pts</p>
          <p className="text-sm text-slate-600">
            From 573 to the high 700s across the board — +221 Equifax, +216 Experian, +208 TransUnion, all in one program.
          </p>
          <ul className="mx-auto mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-slate-500">
            <li>Single-bureau jumps past +200 — clients into the 800s</li>
            <li>Dozens of negative items removed per file</li>
            <li>Tracked across Equifax, Experian &amp; TransUnion</li>
          </ul>
          <p className="mt-2 text-xs text-slate-400">Shared with permission. Details redacted. Individual results vary.</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/results" className="btn-secondary border-black/10 text-navy">View Client Results</Link>
          <Link to="/apply" className="btn-primary">Fix My Credit</Link>
        </div>
      </Section>

      <Section eyebrow="Why People Trust Us" title="Trust built on process, not promises." tone="muted" description="We don't lead with stock photos or invented numbers. We earn trust by being transparent about exactly how we work.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: 'Clear file audit', desc: "We review every account and every line on your report, so you know exactly what you're working with." },
            { title: 'Tracked dispute progress', desc: 'You see each round as it happens. No black box, just a clear record of what was challenged.' },
            { title: 'Transparent next steps', desc: 'You always know what comes next and why. No surprises, no vague timelines.' },
            { title: 'Real human support', desc: "Questions go to a real person, not a ticket queue. Talk it through with someone who knows your file." },
            { title: 'No fake guarantees', desc: "We're honest about what's possible and what isn't. We won't promise outcomes we can't control." },
            { title: 'Real stories only', desc: 'Every outcome we publish is real, consented, and verified first — see the actual files on our results page.' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm shadow-black/5">
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[220px_1fr]">
          <div className="mx-auto h-48 w-48 overflow-hidden rounded-full border-4 border-green/20 md:h-full md:w-full md:rounded-3xl">
            <img src="/founder.jpg" alt="Xavier, Founder of Relentless Credit Builder" width={400} height={480} className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="badge">Meet the Founder</p>
            <h3 className="mt-3 text-2xl font-bold text-navy">Xavier</h3>
            <p className="text-sm font-medium text-slate-500">Founder, Relentless Credit Builder</p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Relentless is led by Xavier — hands-on with every file. He built the company on transparent
              review, plain-language education, and a disciplined process, so you always know where you
              stand and what comes next.
            </p>
            <blockquote className="mt-4 border-l-4 border-green pl-4 italic text-slate-700">
              &ldquo;Credit isn&apos;t a character grade. It&apos;s a system. And systems can be fixed. That&apos;s the whole reason I built Relentless.&rdquo;
            </blockquote>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              <li>Tampa-based, nationwide</li>
              <li>Hands-on with every file</li>
              <li>Honest, FCRA-aligned process</li>
            </ul>
            <Link to="/about" className="mt-5 inline-block text-sm font-semibold text-green hover:underline">
              Read the full story
            </Link>
          </div>
        </div>
      </Section>

      <Section eyebrow="Questions, Answered" title="Straight answers, no pressure." tone="muted">
        <FAQ items={faqs} />
        <p className="mt-8 text-center">
          <Link to="/contact" className="text-sm font-semibold text-green hover:underline">
            Still have a question? Talk to a real person
          </Link>
        </p>
      </Section>

      <CTASection
        title="Ready to see what's actually possible?"
        description="Start with a no-obligation consultation. We'll review your situation, answer your questions, and lay out a clear next step. No pressure, no upfront credit pull."
        primaryCta={{ href: '/free-consultation', label: 'Start My Credit Review' }}
        secondaryCta={{ href: '/how-it-works', label: 'See How It Works' }}
      />
    </>
  );
}
