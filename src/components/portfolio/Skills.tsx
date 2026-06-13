import { Section } from "./Section";

const groups = [
  {
    title: "Hardware Description & Verification",
    icon: "▣",
    items: [
      { name: "Verilog", level: 88 },
      { name: "SystemVerilog", level: 78 },
      { name: "VHDL", level: 72 },
      { name: "UVM Concepts", level: 68 },
    ],
  },
  {
    title: "Scripting & Automation",
    icon: "⌘",
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 78 },
      { name: "Tcl", level: 70 },
      { name: "Bash Shell", level: 75 },
    ],
  },
  {
    title: "EDA Tools & FPGAs",
    icon: "◈",
    items: [
      { name: "Xilinx Vivado", level: 82 },
      { name: "ModelSim / QuestaSim", level: 78 },
      { name: "MATLAB", level: 74 },
      { name: "VS Code", level: 92 },
    ],
  },
  {
    title: "Databases & Utilities",
    icon: "⬢",
    items: [
      { name: "MySQL", level: 82 },
      { name: "MongoDB", level: 72 },
      { name: "Git / GitHub", level: 88 },
      { name: "REST APIs", level: 78 },
    ],
  },
];

const fundamentals = [
  "Object-Oriented Programming",
  "Computer Architecture",
  "Digital Electronics",
  "CMOS Basics",
  "Problem Solving",
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="// Technical Stack"
      title={
        <>
          Tooling across the <span className="text-gradient">full silicon flow</span>.
        </>
      }
    >
      <div className="grid md:grid-cols-2 gap-6">
        {groups.map((g) => (
          <div key={g.title} className="glass card-tilt rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
            <div className="flex items-center gap-3 mb-5">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/15 border border-primary/30 text-primary text-xl">
                {g.icon}
              </div>
              <h3 className="font-display font-bold text-lg">{g.title}</h3>
            </div>
            <ul className="space-y-4">
              {g.items.map((it) => (
                <li key={it.name}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="font-mono text-foreground">{it.name}</span>
                    <span className="font-mono text-xs text-cyan">{it.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-cyan shadow-[0_0_12px_oklch(0.72_0.20_240/0.8)]"
                      style={{ width: `${it.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
          // Core Fundamentals
        </div>
        <div className="flex flex-wrap gap-3">
          {fundamentals.map((f) => (
            <span
              key={f}
              className="rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm text-foreground hover:bg-primary/15 hover:shadow-[0_0_16px_oklch(0.72_0.20_240/0.4)] transition"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
