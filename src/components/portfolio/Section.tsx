import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-cyan mb-4">
            <span className="h-px w-8 bg-cyan" />
            {eyebrow}
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-black leading-tight">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
