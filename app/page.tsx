'use client';

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "../components/Section";

const heroBubbles = [
  { size: 220, top: "18%", left: "12%", animationClass: "animate-blob-slow" },
  { size: 160, top: "38%", left: "48%", animationClass: "animate-blob-medium" },
  { size: 260, top: "56%", left: "68%", animationClass: "animate-blob-fast" },
  { size: 140, top: "62%", left: "24%", animationClass: "animate-blob-medium" },
  { size: 190, top: "28%", left: "72%", animationClass: "animate-blob-slow" }
];

function LiquidHeroDemo() {
  return (
    <div className="relative flex h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#130f2f] via-[#090b1c] to-[#051937] p-10">
      <svg className="absolute inset-0 h-0 w-0">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -7"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div className="absolute inset-0 opacity-40 blur-3xl">
        <div className="glow-orb -left-20 top-10" />
        <div className="glow-orb left-1/2 top-1/4" />
        <div className="glow-orb -right-12 bottom-10" />
      </div>
      <div className="absolute inset-0" style={{ filter: "url(#goo)" }}>
        {heroBubbles.map((bubble, idx) => (
          <div
            key={idx}
            className={`absolute ${bubble.animationClass} bg-gradient-to-br from-neon-purple/70 via-neon-blue/70 to-neon-cyan/70`}
            style={{
              width: bubble.size,
              height: bubble.size,
              top: bubble.top,
              left: bubble.left,
              borderRadius: "45% 55% 60% 40% / 55% 45% 40% 60%"
            }}
          />
        ))}
      </div>
      <div className="relative z-10 max-w-xl space-y-4">
        <p className="uppercase tracking-[0.5em] text-neon-cyan/90">IMMERSIVE HERO</p>
        <h3 className="text-4xl font-bold text-white drop-shadow-[0_0_35px_rgba(74,190,255,0.5)] md:text-5xl">
          Liquid Metamorph Hero
        </h3>
        <p className="text-lg text-white/70">
          Create a premium first impression with a morphing liquid canvas, perfect for product launches and creative studios.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <button className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-neon-purple/80 hover:bg-neon-purple/20 shadow-lg shadow-black/30">
            Explore Motion
          </button>
          <button className="rounded-full border border-white/10 bg-gradient-to-r from-neon-cyan/60 to-neon-purple/60 px-5 py-2 text-sm font-semibold text-white shadow-[0_0_22px_rgba(160,124,255,0.35)] transition-transform hover:scale-105">
            View Showcase
          </button>
        </div>
      </div>
      <div className="relative z-10 self-end rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-medium text-white/70 shadow-lg shadow-black/40">
        3D Liquids • Gooey Morphs • Spotlight CTA
      </div>
    </div>
  );
}

const navItems = [
  { label: "Strategy", description: "Product positioning & narrative" },
  { label: "Design", description: "Immersive digital experiences" },
  { label: "Motion", description: "Advanced interaction systems" },
  { label: "Growth", description: "Conversion & retention loops" }
];

function LiquidNavDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [indicator, setIndicator] = useState({ width: 0, left: 0, top: 0, height: 0 });

  useEffect(() => {
    const first = containerRef.current?.querySelector<HTMLButtonElement>("button");
    if (first) {
      updateIndicator(first);
    }
  }, []);

  const updateIndicator = (target: HTMLButtonElement) => {
    const containerRect = containerRef.current?.getBoundingClientRect();
    const { width, left, top, height } = target.getBoundingClientRect();
    if (!containerRect) return;
    setIndicator({
      width,
      height,
      left: left - containerRect.left,
      top: top - containerRect.top
    });
  };

  return (
    <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#090a1a] via-[#080720] to-[#0b0d2a] p-10">
      <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-neon-blue/30 via-neon-cyan/20 to-transparent blur-3xl" />
      <div className="relative flex w-full max-w-3xl flex-col gap-8">
        <div className="rounded-full border border-white/10 bg-white/10 px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
          Liquid Magnetic Navigation
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-6 backdrop-blur-xl">
          <div ref={containerRef} className="relative flex flex-col gap-4">
            <AnimatePresence>
              {indicator.width > 0 && (
                <motion.span
                  key="indicator"
                  className="absolute rounded-2xl bg-gradient-to-br from-neon-cyan/30 via-neon-purple/25 to-neon-blue/30"
                  initial={false}
                  animate={{
                    width: indicator.width + 36,
                    height: indicator.height + 18,
                    x: indicator.left - 18,
                    y: indicator.top - 9
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 24 }}
                  style={{ filter: "blur(0px)" }}
                />
              )}
            </AnimatePresence>
            {navItems.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onMouseEnter={(event) => {
                  updateIndicator(event.currentTarget);
                  setHoveredIndex(index);
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative z-10 flex flex-col gap-1 rounded-2xl border border-white/5 bg-white/5 px-6 py-5 text-left transition-all duration-500 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold tracking-tight text-white">{item.label}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/30">Explore</span>
                </div>
                <motion.span
                  animate={{ opacity: hoveredIndex === index ? 1 : 0.65 }}
                  transition={{ duration: 0.4 }}
                  className="text-sm text-white/60"
                >
                  {item.description}
                </motion.span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LiquidCursorDemo() {
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const droplets = useMemo(
    () =>
      new Array(9).fill(null).map((_, i) => ({
        delay: (i % 3) * 0.4,
        duration: 3 + i * 0.15,
        size: 80 + (i % 4) * 30,
        left: `${10 + (i * 23) % 80}%`,
        top: `${20 + ((i * 17) % 55)}%`
      })),
    []
  );

  return (
    <div
      className="relative h-[360px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#071026] via-[#040713] to-[#02020a]"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        setCursor({ x, y });
      }}
    >
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at ${cursor.x}% ${cursor.y}%, rgba(50, 245, 200, 0.45), transparent 55%)`
        }}
      />
      <div className="absolute inset-0">
        {droplets.map((droplet, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-gradient-to-br from-neon-pink/40 via-neon-purple/35 to-neon-blue/25 blur-2xl"
            style={{ width: droplet.size, height: droplet.size, left: droplet.left, top: droplet.top }}
            animate={{ scale: [0.8, 1.2, 0.85], opacity: [0.5, 0.9, 0.55] }}
            transition={{ duration: droplet.duration, repeat: Infinity, repeatType: "mirror", delay: droplet.delay }}
          />
        ))}
      </div>
      <div className="relative z-10 flex h-full flex-col justify-between p-10">
        <div className="flex items-center justify-between">
          <p className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
            Reactive Spotlight
          </p>
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">Cursor Sensitive</p>
        </div>
        <div className="space-y-3">
          <h3 className="text-3xl font-semibold text-white drop-shadow-[0_0_30px_rgba(160,124,255,0.55)]">
            Liquid Spotlight Interactions
          </h3>
          <p className="max-w-md text-sm text-white/70">
            Blend cursor-localized gradients with animated droplets to produce a premium reactive field effect. Perfect for product
            configurators and immersive storytelling.
          </p>
        </div>
      </div>
    </div>
  );
}

const waveLayers = [
  { color: "rgba(72, 161, 255, 0.55)", delay: 0 },
  { color: "rgba(160, 124, 255, 0.5)", delay: 0.15 },
  { color: "rgba(255, 94, 210, 0.45)", delay: 0.3 }
];

function LiquidWaveRevealDemo() {
  return (
    <div className="relative flex h-[380px] flex-col justify-between overflow-hidden rounded-3xl bg-[#060214]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(160,124,255,0.22),transparent_60%),radial-gradient(circle_at_80%_40%,rgba(50,245,200,0.25),transparent_60%)]" />
      <div className="relative z-10 p-10">
        <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
          Liquid Reveal Section
        </p>
        <h3 className="mt-6 text-4xl font-semibold text-white drop-shadow-[0_0_35px_rgba(77,139,255,0.5)]">
          Wave-Gated Storytelling
        </h3>
        <p className="mt-4 max-w-2xl text-sm text-white/75">
          Stagger layered wave masks to unveil content with cinematic pace. Combine clip-path animations and gradient overlays for a
          polished scroll reveal.
        </p>
      </div>
      <div className="relative h-[200px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#060214] via-transparent to-transparent" />
        {waveLayers.map((layer, index) => (
          <motion.div
            key={layer.color}
            className="absolute bottom-[-65%] left-1/2 h-[180%] w-[160%] -translate-x-1/2 rounded-[45%]"
            style={{ background: `radial-gradient(circle, ${layer.color}, rgba(4, 7, 19, 0.9))`, filter: "blur(30px)" }}
            initial={{ y: "70%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.6, delay: layer.delay, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="relative flex min-h-screen w-full flex-col gap-20 px-6 pb-32 pt-24 md:px-12">
      <header className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
          Liquid Luxe Interactions
        </div>
        <h1 className="mt-6 text-4xl font-semibold text-white md:text-6xl">
          Top-Tier Liquid Transitions That Instantly Elevate Your UI
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-white/65">
          Explore hero-level liquid motion blueprints, crafted for premium web experiences. Each pattern blends fluid animation,
          polished gradients, and production-ready code snippets.
        </p>
      </header>

      <Section
        id="liquid-hero"
        title="Metamorphic Liquid Hero"
        tagline="Hero Transition"
        description="A cinematic hero treatment using gooey metaballs and spotlight call-to-actions. Elevate landing pages with premium motion that feels physics-driven and tactile."
        demo={<LiquidHeroDemo />}
        code={[
          {
            label: "Hero Layout",
            language: "tsx",
            snippet: `export function LiquidHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl p-10 bg-gradient-to-br from-[#130f2f] via-[#090b1c] to-[#051937]">
      <div className="absolute inset-0" style={{ filter: "url(#goo)" }}>
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className={\`absolute animate-\${bubble.speed} bg-gradient-to-br from-cyan-400/70 via-blue-500/70 to-purple-500/70\`}
            style={{ ...bubble.frame }}
          />
        ))}
      </div>
      <article className="relative z-10 max-w-xl space-y-4 text-white">
        <p className="tracking-[0.5em] uppercase text-cyan-300">Immersive Hero</p>
        <h1 className="text-5xl font-bold drop-shadow-[0_0_30px_rgba(74,190,255,0.5)]">
          Liquid Metamorph Hero
        </h1>
        <p className="text-lg text-white/70">
          Morphing metaballs fused with gradient spotlights for an ultra-premium product reveal.
        </p>
      </article>
    </section>
  );
}`
          },
          {
            label: "Animation Tokens",
            language: "css",
            snippet: `.animate-blob-slow {
  animation: blob-drift 18s ease-in-out infinite;
}

@keyframes blob-drift {
  0% { transform: translate3d(0,0,0) scale(1); }
  33% { transform: translate3d(10%, -8%, 0) scale(1.15); }
  66% { transform: translate3d(-12%, 12%, 0) scale(0.9); }
  100% { transform: translate3d(0,0,0) scale(1); }
}

.glass-card {
  backdrop-filter: blur(22px);
  border: 1px solid rgba(255,255,255,0.12);
  background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(15,18,42,0.9));
}`
          }
        ]}
      />

      <Section
        id="liquid-nav"
        title="Magnetic Liquid Navigation"
        tagline="Menu Transition"
        description="Create a fluid navigation rail with an adaptive gradient indicator that glides to the active item. Framer Motion powers silky spring transitions synced with microcopy."
        demo={<LiquidNavDemo />}
        code={[
          {
            label: "Magnetic Menu",
            language: "tsx",
            snippet: `const items = ["Strategy", "Design", "Motion", "Growth"];

export function LiquidNav() {
  const ref = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ width: 0, height: 0, left: 0, top: 0 });

  const moveIndicator = (node: HTMLButtonElement) => {
    const host = ref.current?.getBoundingClientRect();
    const box = node.getBoundingClientRect();
    if (!host) return;
    setIndicator({
      width: box.width,
      height: box.height,
      left: box.left - host.left,
      top: box.top - host.top
    });
  };

  return (
    <div ref={ref} className="relative grid gap-4">
      <motion.span
        className="absolute rounded-2xl bg-gradient-to-br from-cyan-400/30 via-blue-500/25 to-purple-500/30"
        initial={false}
        animate={{
          width: indicator.width + 36,
          height: indicator.height + 18,
          x: indicator.left - 18,
          y: indicator.top - 9
        }}
        transition={{ type: "spring", stiffness: 200, damping: 24 }}
      />
      {items.map((item) => (
        <button
          key={item}
          onMouseEnter={(event) => moveIndicator(event.currentTarget)}
          className="relative z-10 rounded-2xl border border-white/5 bg-white/5 px-6 py-5 text-left text-lg font-semibold text-white transition-all hover:bg-white/10"
        >
          {item}
        </button>
      ))}
    </div>
  );
}`
          },
          {
            label: "Glassy Shell",
            language: "css",
            snippet: `.menu-shell {
  border-radius: 32px;
  padding: 32px;
  backdrop-filter: blur(26px);
  background: linear-gradient(160deg, rgba(14, 19, 46, 0.92), rgba(12, 15, 34, 0.65));
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 35px 120px rgba(5, 12, 35, 0.6);
}

.magnetic-indicator {
  filter: blur(0px);
  border-radius: 32px;
  background: radial-gradient(circle at 30% 30%, rgba(50, 245, 200, 0.38), rgba(74, 142, 255, 0.28));
}`
          }
        ]}
      />

      <Section
        id="liquid-spotlight"
        title="Reactive Liquid Spotlight"
        tagline="Cursor Transition"
        description="A responsive spotlight field that tracks the cursor and animates supporting droplets. Blend gradients to deliver an elevated hover state or hero background."
        demo={<LiquidCursorDemo />}
        code={[
          {
            label: "Cursor Field",
            language: "tsx",
            snippet: `export function LiquidSpotlight() {
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  return (
    <div
      className="relative h-96 overflow-hidden rounded-3xl bg-[#040713]"
      onMouseMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        setCursor({
          x: ((event.clientX - box.left) / box.width) * 100,
          y: ((event.clientY - box.top) / box.height) * 100
        });
      }}
    >
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: \`radial-gradient(circle at \${cursor.x}% \${cursor.y}%, rgba(50, 245, 200, 0.45), transparent 55%)\`
        }}
      />
      {/* droplets + overlay */}
    </div>
  );
}`
          },
          {
            label: "Droplet Animation",
            language: "ts",
            snippet: `const droplets = Array.from({ length: 9 }).map((_, index) => ({
  delay: (index % 3) * 0.4,
  size: 80 + (index % 4) * 30,
  left: \`\${10 + (index * 23) % 80}%\`,
  top: \`\${20 + ((index * 17) % 55)}%\`
}));

return droplets.map((droplet) => (
  <motion.span
    key={droplet.left}
    className="absolute rounded-full bg-gradient-to-br from-neon-pink/40 via-neon-purple/35 to-neon-blue/25 blur-2xl"
    animate={{ scale: [0.8, 1.2, 0.85], opacity: [0.5, 0.9, 0.55] }}
    transition={{ duration: droplet.duration, repeat: Infinity, repeatType: "mirror", delay: droplet.delay }}
  />
));`
          }
        ]}
      />

      <Section
        id="liquid-wave"
        title="Wave-Gated Section Reveal"
        tagline="Scroll Transition"
        description="Stack multiple gradient waves with staggered timings to introduce content as viewers scroll. The wave crest acts like a curtain, revealing sections with refined motion."
        demo={<LiquidWaveRevealDemo />}
        code={[
          {
            label: "Wave Layers",
            language: "tsx",
            snippet: `const layers = [
  { color: "rgba(72, 161, 255, 0.55)", delay: 0 },
  { color: "rgba(160, 124, 255, 0.5)", delay: 0.15 },
  { color: "rgba(255, 94, 210, 0.45)", delay: 0.3 }
];

export function WaveReveal() {
  return (
    <div className="relative h-80 overflow-hidden rounded-3xl bg-[#060214]">
      {layers.map((layer) => (
        <motion.div
          key={layer.color}
          className="absolute bottom-[-65%] left-1/2 h-[180%] w-[160%] -translate-x-1/2 rounded-[45%]"
          style={{ background: \`radial-gradient(circle, \${layer.color}, rgba(4, 7, 19, 0.9))\`, filter: "blur(30px)" }}
          whileInView={{ y: "0%" }}
          initial={{ y: "70%" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.6, delay: layer.delay, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}`
          },
          {
            label: "Reveal Styling",
            language: "css",
            snippet: `.wave-shell {
  border-radius: 36px;
  background: radial-gradient(circle at 25% 15%, rgba(160, 124, 255, 0.22), transparent 60%),
              radial-gradient(circle at 80% 40%, rgba(50, 245, 200, 0.25), transparent 60%);
  position: relative;
  overflow: hidden;
}

.wave-shell::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(6, 2, 20, 0.6), rgba(6, 2, 20, 0));
}`
          }
        ]}
      />

      <footer className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 text-center text-sm text-white/50">
        <p>Built for high-end hero experiences, advanced navigation, and immersive storytelling.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Metaball Gooey Filters</span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Framer Motion Springs</span>
          <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Gradient Wave Reveals</span>
        </div>
      </footer>
    </main>
  );
}
