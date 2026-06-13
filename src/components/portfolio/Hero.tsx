import { useEffect, useState } from "react";

const ROLES = [
  "RTL Design Engineer",
  "Verification Specialist",
  "Physical Design Enthusiast",
  "AI Hardware Accelerator",
  "Problem Solver",
];

function useTypewriter(words: string[], speed = 80, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) setTimeout(() => setDeleting(true), pause);
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setI((p) => p + 1);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="home" className="relative min-h-screen flex items-center hero-bg overflow-hidden pt-24">
      {/* grid + circuit overlay */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      {/* floating circuit svg */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="trace" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.20 240)" stopOpacity="0" />
            <stop offset="50%" stopColor="oklch(0.78 0.22 235)" stopOpacity="1" />
            <stop offset="100%" stopColor="oklch(0.82 0.18 200)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 120 L300 120 L340 160 L600 160 L640 200 L1200 200" stroke="url(#trace)" strokeWidth="1.5" fill="none" className="animate-trace" />
        <path d="M0 640 L200 640 L240 600 L520 600 L560 560 L900 560 L940 600 L1200 600" stroke="url(#trace)" strokeWidth="1.5" fill="none" className="animate-trace" style={{ animationDelay: "1s" }} />
        <path d="M0 360 L150 360 L190 400 L450 400 L490 360 L800 360 L840 400 L1200 400" stroke="url(#trace)" strokeWidth="1.5" fill="none" className="animate-trace" style={{ animationDelay: "2s" }} />
      </svg>

      {/* particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-primary/60"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            boxShadow: "0 0 12px oklch(0.72 0.20 240 / 0.8)",
            animation: `float-slow ${4 + Math.random() * 6}s ease-in-out ${Math.random() * 4}s infinite`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center w-full">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Online · Fresher · Open to Roles
          </div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.05]">
            <span className="text-gradient neon-text">THANNERU</span>
            <br />
            <span className="text-foreground">SRI LAKSHMI</span>
            <br />
            <span className="text-foreground">NARASIMHA</span>
          </h1>
          <p className="mt-6 font-mono text-sm sm:text-base uppercase tracking-[0.4em] text-cyan">
            VLSI Engineer
          </p>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Engineering the future of silicon, from logic to layout.
          </p>

          <div className="mt-6 font-mono text-base sm:text-lg">
            <span className="text-muted-foreground">&gt; role.init(</span>
            <span className="text-primary neon-text">{typed}</span>
            <span className="text-muted-foreground">)</span>
            <span className="ml-1 inline-block h-5 w-2 bg-primary align-middle animate-blink" />
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-primary to-cyan px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.20_240/0.5)] hover:shadow-[0_0_50px_oklch(0.72_0.20_240/0.8)] transition"
            >
              View Blueprints →
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/5 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary hover:bg-primary/15 transition"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:border-primary/40 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* chip visual */}
        <div className="relative hidden lg:flex items-center justify-center">
          <div className="relative animate-float">
            <div className="absolute -inset-10 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative h-80 w-80 rounded-3xl glass glow-border p-6 grid place-items-center">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <linearGradient id="chip" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.20 240)" />
                    <stop offset="100%" stopColor="oklch(0.82 0.18 200)" />
                  </linearGradient>
                </defs>
                {/* pins */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <g key={`t${i}`}>
                    <rect x={40 + i * 16} y={20} width="6" height="14" fill="url(#chip)" opacity="0.8" />
                    <rect x={40 + i * 16} y={166} width="6" height="14" fill="url(#chip)" opacity="0.8" />
                    <rect x={20} y={40 + i * 16} width="14" height="6" fill="url(#chip)" opacity="0.8" />
                    <rect x={166} y={40 + i * 16} width="14" height="6" fill="url(#chip)" opacity="0.8" />
                  </g>
                ))}
                <rect x="40" y="40" width="120" height="120" rx="10" fill="oklch(0.15 0.04 260)" stroke="url(#chip)" strokeWidth="2" />
                <rect x="60" y="60" width="80" height="80" rx="6" fill="none" stroke="url(#chip)" strokeWidth="1" opacity="0.6" />
                <text x="100" y="105" textAnchor="middle" fontFamily="Orbitron" fontWeight="900" fontSize="20" fill="url(#chip)">VLSI</text>
                <text x="100" y="125" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" fill="oklch(0.82 0.18 200)">v.2026</text>
              </svg>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              SoC · Node 5nm
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
