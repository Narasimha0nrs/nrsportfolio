import { Section } from "./Section";

export function Objective() {
  return (
    <Section
      id="objective"
      eyebrow="// Core Objective"
      title={
        <>
          Mission <span className="text-gradient">parameters</span>.
        </>
      }
    >
      <div className="relative glass rounded-3xl p-8 sm:p-14 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan/20 blur-3xl" />
        <div className="relative">
          <div className="font-mono text-xs uppercase tracking-[0.4em] text-cyan mb-5">
            objective.run()
          </div>
          <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-foreground">
            Seeking high-impact professional opportunities as an{" "}
            <span className="text-gradient neon-text">Associate VLSI Engineer</span> where I can
            contribute to complex digital logic designs, learn modern tape-out methodologies, and
            grow by building <span className="text-gradient">impactful silicon architectures</span>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Intel", "NVIDIA", "Qualcomm", "AMD", "TSMC", "ARM"].map((c) => (
              <span
                key={c}
                className="font-mono text-xs uppercase tracking-wider rounded-full border border-border bg-secondary/40 px-4 py-2 text-muted-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
