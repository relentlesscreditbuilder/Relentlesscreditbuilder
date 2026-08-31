import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import LeadForm from '../components/LeadForm';
import { canonical } from '../lib/site';

const expectations = [
  { title: 'Send the form', desc: 'Share your goals and the best way to reach you. It takes a minute.' },
  { title: 'Quick reply', desc: 'The team reviews every message and follows up within 1–2 business days.' },
  { title: 'Free 15-minute review', desc: 'A no-pressure look at your situation and where a plan could help.' },
  { title: 'A clear next step', desc: 'Leave the call knowing exactly what a path forward could look like.' },
];

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact · Relentless Credit Builder</title>
        <meta name="description" content="Have a question or ready to get started? Send a quick message and the Relentless team will reach out." />
        <link rel="canonical" href={canonical('/contact')} />
        <meta property="og:title" content="Contact · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/contact')} />
      </Head>

      <PageHero
        title="Let's talk about your credit goals."
        description="Have a question or ready to get started? Send a quick message and the Relentless team will reach out to set up a free 15-minute review, with no obligation and no credit pull to start."
        note="Remote, nationwide · No credit pull to start · No-obligation review · Privacy-first, always"
      />

      <Section eyebrow="What to expect" title="Simple, no pressure.">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            {expectations.map((item, index) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green/10 font-bold text-green">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              Prefer the full intake? The{' '}
              <Link to="/apply" className="font-semibold text-green hover:underline">
                application form
              </Link>{' '}
              captures more detail for a faster, more personalized response.
            </p>
          </div>

          <LeadForm variant="contact" />
        </div>
      </Section>
    </>
  );
}
