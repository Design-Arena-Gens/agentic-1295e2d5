import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  tagline: string;
  description: string;
  demo: ReactNode;
  code: {
    label: string;
    language: string;
    snippet: string;
  }[];
}

export function Section({
  id,
  title,
  tagline,
  description,
  demo,
  code
}: SectionProps) {
  return (
    <section
      id={id}
      className="group relative mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl transition-colors duration-700 hover:border-neon-cyan/60 hover:bg-white/10 md:p-12"
    >
      <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <header className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-neon-cyan">{tagline}</p>
        <h2 className="section-title">{title}</h2>
        <p className="max-w-3xl text-lg text-white/70">{description}</p>
      </header>
      <div className="demo-card">{demo}</div>
      <div className="grid gap-4 md:grid-cols-2">
        {code.map((block) => (
          <div key={block.label} className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
              {block.label} <span className="text-white/40">({block.language})</span>
            </p>
            <pre className="code-block">
              <code>{block.snippet}</code>
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}
