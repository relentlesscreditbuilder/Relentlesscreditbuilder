import { ReactNode } from "react";

export default function Section({
  eyebrow,
  title,
  description,
  children,
  className = "",
  tone = "light",
  id,
}: {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
  tone?: "light" | "muted" | "dark";
  id?: string;
}) {
  const toneClass =
    tone === "dark" ? "bg-navy text-white" : tone === "muted" ? "bg-slate-50" : "bg-white";

  return (
    <section id={id} className={`${toneClass} py-16 md:py-24 ${className}`}>
      <div className="container-page">
        {(eyebrow || title || description) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && (
              <p className={`badge ${tone === "dark" ? "" : ""}`}>{eyebrow}</p>
            )}
            {title && (
              <h2
                className={`mt-4 text-3xl font-bold tracking-tight md:text-4xl ${
                  tone === "dark" ? "text-white" : "text-navy"
                }`}
              >
                {title}
              </h2>
            )}
            {description && (
              <p className={`mt-4 text-lg leading-relaxed ${tone === "dark" ? "text-white/70" : "text-slate-600"}`}>
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
