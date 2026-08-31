import { useState } from 'react';
import type { FormEvent } from 'react';
import { submitLead } from '../lib/base44Client';

const SCORE_RANGES = ['Under 500', '500–549', '550–599', '600–649', '650–699', '700+'];

export default function LeadForm({ variant = 'consultation' }: { variant?: 'consultation' | 'contact' }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const result = await submitLead({ ...data, variant });
    if (result.ok) {
      setSubmitted(true);
      setDemo(Boolean(result.demo));
      form.reset();
    } else {
      setError('Something went wrong sending your info. Please try again, or call/email us directly.');
    }
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green/30 bg-green/10 p-8 text-center">
        <p className="text-lg font-semibold text-navy">Thanks — you&apos;re on our list.</p>
        <p className="mt-2 text-sm text-slate-600">
          A member of the Relentless team will reach out within 1–2 business days to schedule your free
          15-minute review. No obligation, no credit pull to start.
        </p>
        {demo && (
          <p className="mt-3 text-xs text-slate-500">
            Demo mode: your message was not sent anywhere. Link this project to a Base44 app with{' '}
            <code>base44 login</code> + <code>base44 deploy</code> to start capturing real leads.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5 md:p-10"
    >
      <div>
        <h3 className="text-lg font-bold text-navy">About you</h3>
        <p className="text-sm text-slate-500">Just enough to say hello and follow up.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <TextField name="firstName" label="First name" required />
          <TextField name="lastName" label="Last name" required />
          <TextField name="phone" label="Mobile phone (optional)" type="tel" />
          <TextField name="email" label="Email" type="email" required />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-navy">Where&apos;s your credit today?</h3>
        <p className="text-sm text-slate-500">Your best guess is fine — no pull, no judgment.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SCORE_RANGES.map((range) => (
            <label
              key={range}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm has-[:checked]:border-green has-[:checked]:bg-green/10 has-[:checked]:text-green"
            >
              <input type="radio" name="scoreRange" value={range} className="sr-only" />
              {range}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-navy">Anything we should know?</h3>
        <p className="text-sm text-slate-500">Optional — goals, worries, deadlines, anything on your mind.</p>
        <textarea
          name="message"
          rows={4}
          className="mt-3 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-green"
          placeholder="Tell us a bit about your situation..."
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
        {submitting ? 'Sending...' : variant === 'contact' ? 'Send my message' : 'Request my free consultation'}
      </button>

      <p className="text-center text-xs text-slate-400">
        Sent securely to the Relentless Credit Builder team. We never share your information.
      </p>
    </form>
  );
}

function TextField({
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
