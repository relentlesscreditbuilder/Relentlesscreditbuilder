import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import StepList from '../components/StepList';
import FAQ from '../components/FAQ';
import CTASection from '../components/CTASection';
import { canonical } from '../lib/site';

const steps = [
  {
    title: 'Consultation',
    description: 'Start with a no-obligation consultation. The Relentless team reviews your goals, asks about your current credit situation, and determines the best way to help.',
    bullets: ['No hard credit pull required', 'Discuss your current credit profile', 'Share your goals and timeline', 'Review service options'],
  },
  {
    title: 'Review your profile',
    description: "Pull all three credit bureau reports and review them in detail, identifying what's there, what may be inaccurate, and what's currently affecting your profile.",
    bullets: ['Review all three credit bureaus', 'Identify inaccurate or outdated items', "Understand what's affecting your profile", 'Document findings'],
  },
  {
    title: 'Build the strategy',
    description: "Based on your profile, goals, and situation, the team develops a personalized plan, whether that's dispute letters, profile building, or funding preparation.",
    bullets: ['Personalized approach for your situation', 'Dispute letters for applicable items', 'Business credit guidance if needed', 'Clear next-step roadmap'],
  },
  {
    title: 'Challenge & track',
    description: 'For items that qualify, submit formal disputes to the relevant bureaus and creditors. Track responses and adjust the strategy based on outcomes.',
    bullets: ['Bureau dispute submissions', 'Creditor communications as needed', 'Track responses and timelines', 'Adjust based on results'],
  },
  {
    title: 'Prepare for opportunities',
    description: 'As your profile evolves, the team helps you understand what that means for financial decisions, and how to position for stronger conversations down the road.',
    bullets: ['Credit review for funding readiness', 'Application preparation guidance', 'Ongoing education and strategy', 'Long-term profile positioning'],
  },
];

const faqs = [
  { q: 'How long does the process take?', a: 'Timelines vary based on the number of items being reviewed, bureau response times, and each client\'s specific situation. Bureau investigations typically take 30 to 45 days per dispute cycle.' },
  { q: 'Can you guarantee items will be removed?', a: 'No. Relentless Credit Builder does not guarantee the removal of any item. Disputes are formal communications to bureaus and creditors, and outcomes depend on their investigation results.' },
  { q: 'Do you need my bank login or account passwords?', a: 'No. Relentless Credit Builder never needs your bank login credentials or access to your financial accounts. Any documents required for enrollment are uploaded securely to your private client portal.' },
  { q: "What if I'm also interested in business funding?", a: 'Many clients work on both personal credit and business profile preparation at the same time. The Relentless team can help you understand both sides and build toward your funding goals.' },
  { q: 'Is this service available remotely?', a: 'Yes. Relentless Credit Builder works with clients across the country through remote consultations.' },
];

export default function HowItWorksPage() {
  return (
    <>
      <Head>
        <title>How It Works · Relentless Credit Builder</title>
        <meta name="description" content="A clear, step-by-step approach to credit repair and funding readiness with Relentless Credit Builder." />
        <link rel="canonical" href={canonical('/how-it-works')} />
        <meta property="og:title" content="How It Works · Relentless Credit Builder" />
        <meta property="og:url" content={canonical('/how-it-works')} />
      </Head>

      <PageHero
        eyebrow="The Process"
        title="A clear, step-by-step approach."
        description="Working with Relentless is organized, transparent, and built around your specific credit profile and financial goals, so you always know what's happening and what comes next."
        primaryCta={{ href: '/free-consultation', label: 'Start Your Consultation' }}
        secondaryCta={{ href: '/contact', label: 'Book a free review' }}
        note="Free 15-minute review · No credit pull to start · No obligation"
      />

      <Section eyebrow="The Steps" title="How the process works, end to end.">
        <StepList steps={steps} />
      </Section>

      <Section eyebrow="Common Questions" title="Straight answers, no pressure." tone="muted">
        <FAQ items={faqs} />
      </Section>

      <CTASection
        title="Ready to get started?"
        description="Let's review your credit profile and build a plan around your goals. Free 15-minute review, no obligation, no credit pull to start."
        primaryCta={{ href: '/free-consultation', label: 'Start Your Consultation' }}
        secondaryCta={{ href: '/contact', label: 'Contact Us' }}
      />
    </>
  );
}
