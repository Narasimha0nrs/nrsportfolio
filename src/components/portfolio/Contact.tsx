import { useState } from "react";
import { Section } from "./Section";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Section
      id="contact"
      eyebrow="// Secure Channel"
      title={
        <>
          Open a <span className="text-gradient">transmission</span>.
        </>
      }
    >
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <div className="space-y-4">
          <div className="glass rounded-2xl p-6">
            <div className="font-mono text-xs uppercase tracking-wider text-cyan mb-2">Email</div>
            <a href="mailto:narasimhathanneru5@gmail.com" className="font-display text-lg hover:text-primary transition break-all">
              narasimhathanneru5@gmail.com
            </a>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="font-mono text-xs uppercase tracking-wider text-cyan mb-2">LinkedIn</div>
            <a href="https://www.linkedin.com/in/thanneru-sri-lakshmi-narasimha-972bb5244" target="_blank" rel="noreferrer" className="font-display text-lg hover:text-primary transition break-all">
              /in/thanneru-sri-lakshmi-narasimha
            </a>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="font-mono text-xs uppercase tracking-wider text-cyan mb-2">GitHub</div>
            <a href="https://github.com/Narasimha0nrs" target="_blank" rel="noreferrer" className="font-display text-lg hover:text-primary transition">
              github.com/Narasimha0nrs
            </a>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="font-mono text-xs uppercase tracking-wider text-cyan mb-2">Status</div>
            <div className="flex items-center gap-2 text-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-glow" />
              Available for full-time roles · 2027
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 3500);
          }}
          className="relative glass rounded-2xl p-8 overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid-sm opacity-20 pointer-events-none" />
          <div className="relative space-y-5">
            <Field label="Identifier" name="name" placeholder="Your name" />
            <Field label="Return Channel" name="email" type="email" placeholder="you@company.com" />
            <Field label="Subject" name="subject" placeholder="Role · Opportunity · Collaboration" />
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.25em] text-cyan mb-2">
                Payload
              </label>
              <textarea
                rows={5}
                required
                placeholder="Drop your message into the channel..."
                className="w-full rounded-lg bg-background/60 border border-border focus:border-primary/60 focus:shadow-[0_0_24px_oklch(0.72_0.20_240/0.35)] outline-none px-4 py-3 text-sm transition"
              />
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-primary to-cyan px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.20_240/0.5)] hover:shadow-[0_0_50px_oklch(0.72_0.20_240/0.8)] transition"
              >
                {sent ? "Signal Received ✓" : "Transmit Message"}
              </button>
              <a
                href="mailto:narasimhathanneru5@gmail.com"
                className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/5 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary hover:bg-primary/15 transition"
              >
                Hire Me
              </a>
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block font-mono text-[11px] uppercase tracking-[0.25em] text-cyan mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-lg bg-background/60 border border-border focus:border-primary/60 focus:shadow-[0_0_24px_oklch(0.72_0.20_240/0.35)] outline-none px-4 py-3 text-sm transition"
      />
    </div>
  );
}
