import { Section } from "./Section";

const projects = [
  {
    title: "Predictive Hardware Yield Analytics Dashboard",
    status: "Shipped",
    desc: "Designed and deployed an intelligent parameter diagnostic platform using optimized data structures to trace and analyze evaluation metrics for silicon simulation workflows.",
    stack: ["Python", "Machine Learning", "LightGBM", "SHAP", "Dashboard"],
    accent: "from-primary to-cyan",
  },
  {
    title: "8-Bit RISC Processor Core",
    status: "In Design",
    desc: "RTL design of a custom 8-bit RISC pipeline with hazard detection, forwarding, and a minimal ISA — verified with self-checking testbenches.",
    stack: ["Verilog", "RTL", "Testbench", "Vivado"],
    accent: "from-cyan to-primary",
  },
  {
    title: "ASIC / FPGA Prototype Architecture Hub",
    status: "Planned",
    desc: "A modular reference hub for prototyping accelerator IPs on FPGA boards with reusable verification harnesses and synthesis scripts.",
    stack: ["SystemVerilog", "UVM", "Tcl", "FPGA"],
    accent: "from-primary to-cyan",
  },
  {
    title: "Premium Silicon Node Portfolio Website",
    status: "Live",
    desc: "This portfolio — a futuristic, recruiter-ready showcase engineered with cinematic UI, fluid motion, and a clean component architecture.",
    stack: ["React", "TanStack", "Tailwind v4", "Motion"],
    accent: "from-cyan to-primary",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="// Project Blueprints"
      title={
        <>
          Selected <span className="text-gradient">tapeouts</span> & works in flight.
        </>
      }
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="group relative glass card-tilt rounded-2xl p-7 overflow-hidden"
          >
            <div className="absolute inset-0 bg-grid-sm opacity-20 group-hover:opacity-40 transition" />
            <div className={`absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl group-hover:opacity-40 transition`} />

            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan">
                  Blueprint · 0{i + 1}
                </span>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                  {p.status}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold mb-3 group-hover:text-gradient transition">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{p.desc}</p>

              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-border bg-secondary/40 px-2.5 py-1 font-mono text-[11px] text-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
