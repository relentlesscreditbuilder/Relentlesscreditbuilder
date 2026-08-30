import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import IntakeForm from "@/components/IntakeForm";

export const metadata: Metadata = {
  title: "Client Intake — Start Your Credit Repair",
  description: "You found us. Now let's get to work. A few minutes of info is all the team needs to start reading your file and building your plan.",
};

const steps = [
  { title: "Tell us about you", desc: "Your info goes straight to our secure system the moment you hit submit." },
  { title: "We read your file", desc: "The team reviews all three bureaus and builds a game plan around your goals." },
  { title: "You watch the progress", desc: "Disputes go out, your client portal opens, and you see every move we make." },
];

export default function ApplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Intake"
        title="You found us. Now let's get to work."
        description="This is the first real step of your comeback. A few minutes of info is all the team needs to start reading your file and building your plan."
        note="Secure & encrypted · Real human follow-up · No pressure, ever"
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
              Not ready to commit yet? Start with a{" "}
              <Link href="/free-consultation" className="font-semibold text-green hover:underline">
                free, no-obligation consultation
              </Link>{" "}
              and the team will walk you through what a plan could look like.
            </p>
          </div>

          <IntakeForm />
        </div>
      </Section>
    </>
  );
}
