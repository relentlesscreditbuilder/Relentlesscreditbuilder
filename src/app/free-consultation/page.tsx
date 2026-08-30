import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Free Consultation: Secure Credit Review",
  description: "Fifteen minutes. Zero pressure. A real conversation about where your credit stands and what's possible.",
};

const steps = [
  { title: "Tell us where you stand", desc: "A name, a way to reach you, and your best guess at your score. That's all it takes." },
  { title: "A real person reaches out", desc: "The team reviews your info and gets back to you for a free 15-minute conversation." },
  { title: "You leave with a clear next step", desc: "An honest read on your situation and what a plan could look like. No pressure either way." },
];

export default function FreeConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Free Consultation"
        title="Fifteen minutes. Zero pressure."
        description="A real conversation about where your credit stands and what's possible — free, with no credit pull to start. If we can help, we'll show you how. If we can't, we'll tell you who can."
        note="Secure & encrypted · No credit pull to start · No obligation, ever"
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green/10 font-bold text-green">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-navy">{step.title}</h3>
                  <p className="text-sm text-slate-600">{step.desc}</p>
                </div>
              </div>
            ))}
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              Ready for the full intake? If you already know you want to get started, the{" "}
              <Link href="/apply" className="font-semibold text-green hover:underline">
                credit repair intake
              </Link>{" "}
              captures everything the team needs to begin.
            </p>
          </div>

          <LeadForm variant="consultation" />
        </div>
      </Section>
    </>
  );
}
