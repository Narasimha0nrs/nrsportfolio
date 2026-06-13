import { Section } from "./Section";

const stats = [
  { label: "Fresher", sub: "Core Silicon Domain" },
  { label: "B.Tech ECE", sub: "Electronics & Communication" },
  { label: "Class of 2027", sub: "Graduation Year" },
  { label: "Fast Learner", sub: "Adaptive to complex EDAs" },
  { label: "Team Player", sub: "Cross-functional collab" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="// About Me"
      title={
        <>
          Building silicon that thinks <span className="text-gradient">faster</span>.
        </>
      }
    >
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Hi, I'm <span className="text-foreground font-semibold">Thanneru Sri Lakshmi Narasimha</span>, a passionate
            VLSI Engineer focused on architectural logic design, synthesis, and developing optimized hardware accelerator systems.
          </p>
          <p>
            I enjoy turning complex mathematical algorithms into real silicon solutions through clean RTL description code,
            robust verification, and efficient physical layout considerations.
          </p>
          <p>
            Currently, I am continuously learning and sharpening my skills across front-end design flows and backend EDA toolchains
            to become an industry-ready hardware engineer.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass card-tilt rounded-xl p-5 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-grid-sm opacity-30" />
              <div className="relative">
                <div className="font-display font-bold text-lg text-foreground">{s.label}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-cyan">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
