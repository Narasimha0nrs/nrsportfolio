import { Section } from "./Section";

const timeline = [
  {
    year: "2027",
    title: "B.Tech — Electronics & Communication Engineering",
    sub: "PBR Visvodaya Institute of Technology & Science",
    detail: "Pursuing core ECE with focus on VLSI design, digital systems, signal processing, and computer architecture.",
  },
  {
    year: "2024",
    title: "VLSI Design Track — Self-Directed",
    sub: "RTL · Verification · Physical Design",
    detail: "Deep work on Verilog/SystemVerilog, simulator flows, and synthesis fundamentals.",
  },
  {
    year: "2023",
    title: "Higher Secondary — MPC",
    sub: "Mathematics · Physics · Chemistry",
    detail: "Foundations in signals, electronics, and engineering mathematics.",
  },
];

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="// Academic Registry"
      title={
        <>
          A timeline of <span className="text-gradient">learning</span> & engineering.
        </>
      }
    >
      <div className="relative">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-cyan/40 to-transparent" />
        <ul className="space-y-12">
          {timeline.map((t, i) => (
            <li key={t.year} className="relative grid sm:grid-cols-2 gap-6 items-start">
              <div
                className={`sm:text-right ${i % 2 === 1 ? "sm:order-2 sm:text-left" : ""}`}
              >
                <div className="font-display text-4xl font-black text-gradient neon-text">{t.year}</div>
              </div>
              <div className={`${i % 2 === 1 ? "sm:order-1 sm:text-right" : ""}`}>
                <div className="glass card-tilt rounded-xl p-6 inline-block text-left max-w-md">
                  <h3 className="font-display font-bold text-lg">{t.title}</h3>
                  <div className="font-mono text-xs uppercase tracking-wider text-cyan mt-1">
                    {t.sub}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{t.detail}</p>
                </div>
              </div>
              <span className="absolute left-4 sm:left-1/2 top-4 -translate-x-1/2 h-3 w-3 rounded-full bg-primary shadow-[0_0_16px_oklch(0.72_0.20_240/0.8)] animate-pulse-glow" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
