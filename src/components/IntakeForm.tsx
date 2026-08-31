import { useState } from 'react';
import type { FormEvent } from 'react';
import { submitLead } from '../lib/base44Client';

const GOALS = [
  'Improve my credit score',
  'Qualify for a mortgage',
  'Qualify for an auto loan',
  'Obtain business funding',
  'Remove negative items',
  'Rebuild after financial hardship',
  'Other',
];

export default function IntakeForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [demo, setDemo] = useState(false);

  function toggleGoal(goal: string) {
    setSelectedGoals((prev) => (prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const result = await submitLead({ ...data, goals: selectedGoals, variant: 'intake' });
    if (result.ok) {
      setSubmitted(true);
      setDemo(Boolean(result.demo));
      form.reset();
      setSelectedGoals([]);
    } else {
      setError('Something went wrong sending your info. Please try again, or contact us directly.');
    }
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green/30 bg-green/10 p-8 text-center">
        <p className="text-lg font-semibold text-navy">You&apos;re in — welcome to Relentless.</p>
        <p className="mt-2 text-sm text-slate-600">
          The team will follow up securely to verify your identity and set up your client portal. We will
          never ask for your Social Security number, bank login, or card details by email or text — only
          through our encrypted client portal once your account is set up.
        </p>
        {demo && (
          <p className="mt-3 text-xs text-slate-500">
            Demo mode: your intake was not sent anywhere. Link this project to a Base44 app with{' '}
            <code>base44 login</code> + <code>base44 deploy</code> to start capturing real leads.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-3xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5 md:p-10"
    >
      <div>
        <h3 className="text-lg font-bold text-navy">About you</h3>
        <p className="text-sm text-slate-500">How we&apos;ll address you and stay in touch.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field name="firstName" label="First name" required />
          <Field name="lastName" label="Last name" required />
          <Field name="phone" label="Mobile phone" type="tel" required />
          <Field name="email" label="Email" type="email" required />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-navy">What&apos;s your credit goal?</h3>
        <p className="text-sm text-slate-500">Pick everything that applies — it shapes the plan we build for you.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {GOALS.map((goal) => (
            <button
              type="button"
              key={goal}
              onClick={() => toggleGoal(goal)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                selectedGoals.includes(goal)
                  ? 'border-green bg-green/10 text-green'
                  : 'border-black/10 text-slate-600 hover:border-green/40'
              }`}
            >
              {goal}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-navy">Where you live</h3>
        <p className="text-sm text-slate-500">The general area on your credit file — full address is collected securely later.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field name="city" label="City" required />
          <Field name="state" label="State" required />
        </div>
      </div>

      <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-semibold uppercase tracking-wide text-amber-700">A note on privacy</p>
        <p className="mt-1">
          We never collect your Social Security number, bank login, or full card details through this public
          form. Once your account is set up, sensitive identity and payment details are collected only through
          our secure, encrypted client portal.
        </p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
        {submitting ? 'Submitting...' : 'Submit my intake'}
      </button>

      <p className="text-center text-xs text-slate-400">Secure &amp; encrypted · Real human follow-up · No pressure, ever</p>
    </form>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-navy">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-green"
      />
    </label>
  );
}
