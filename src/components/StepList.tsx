export type Step = {
  title: string;
  description: string;
  bullets?: string[];
};

export default function StepList({ steps }: { steps: Step[] }) {
  return (
    <div className="mx-auto grid max-w-4xl gap-6">
      {steps.map((step, index) => (
        <div
          key={step.title}
          className="flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5 sm:flex-row sm:items-start"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green/10 text-lg font-bold text-green">
            {String(index + 1).padStart(2, "0")}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-navy">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
            {step.bullets && (
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {step.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
