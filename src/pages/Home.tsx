import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  FlaskConical,
  BookOpen,
  Download,
  Cpu,
  Palette,
  Binary,
  Waves,
  Layers,
  Scissors,
  SlidersHorizontal,
  Code2,
  FileDown,
} from "lucide-react";
import { APP_DESCRIPTION, REPO_URL } from "../lib/constants";
import { modules } from "../data/modules";
import { experiments } from "../lib/experiments";
import { Card } from "../components/common/Card";
import { ExperimentCard } from "../components/lab/ExperimentCard";
import { useTheme, type Theme } from "../hooks/useTheme";

const DELAY = [
  "delay-100", "delay-200", "delay-300", "delay-400", "delay-500", "delay-600", "delay-700",
] as const;

/* ==================================================================
 * Hero visual — a looping image-processing animation.
 * Every stage is rendered ONCE per theme; the loop only cross-fades,
 * so it stays cheap even on low-end laptops.
 * ================================================================== */
const SIZE = 340;

const PALETTE: Record<Theme, {
  ring: string; ringMajor: string; dot: string; edge: [number, number, number];
  pillFill: string; pillStroke: string; pillText: string;
}> = {
  light: {
    ring: "rgba(148, 163, 184, 0.55)",
    ringMajor: "rgba(28, 98, 245, 0.85)",
    dot: "rgba(28, 98, 245, 0.9)",
    edge: [28, 98, 245],
    pillFill: "rgba(255, 255, 255, 0.94)",
    pillStroke: "rgba(226, 232, 240, 1)",
    pillText: "#1c62f5",
  },
  dark: {
    ring: "rgba(148, 163, 184, 0.40)",
    ringMajor: "rgba(89, 165, 255, 0.9)",
    dot: "rgba(89, 165, 255, 0.95)",
    edge: [89, 165, 255],
    pillFill: "rgba(18, 26, 46, 0.94)",
    pillStroke: "rgba(51, 65, 85, 1)",
    pillText: "#8ec6ff",
  },
};

const LABELS = ["Source", "Downsampled", "Quantized", "Edges", "Rotate 90°"];

function makeCanvas() {
  const c = document.createElement("canvas");
  c.width = SIZE;
  c.height = SIZE;
  return c;
}

function buildStages(theme: Theme): HTMLCanvasElement[] {
  const p = PALETTE[theme];

  // 0 — source pattern (transparent background)
  const src = makeCanvas();
  const s = src.getContext("2d")!;
  const cx = SIZE / 2;
  for (let r = 30; r <= SIZE / 2 - 24; r += 22) {
    s.beginPath();
    s.arc(cx, cx, r, 0, Math.PI * 2);
    s.strokeStyle = r % 66 === 0 ? p.ringMajor : p.ring;
    s.lineWidth = r % 66 === 0 ? 4 : 2;
    s.stroke();
  }
  s.beginPath();
  s.arc(cx, cx, 8, 0, Math.PI * 2);
  s.fillStyle = p.dot;
  s.fill();
  const square = (x: number, y: number, color: string) => {
    s.fillStyle = color;
    s.beginPath();
    s.roundRect(x - 14, y - 14, 28, 28, 6);
    s.fill();
  };
  square(SIZE * 0.22, SIZE * 0.22, "rgba(251, 191, 36, 0.92)");
  square(SIZE * 0.78, SIZE * 0.78, "rgba(16, 185, 129, 0.92)");

  // 1 — downsampled (nearest-neighbour blow-up of a 1/6 copy)
  const down = makeCanvas();
  {
    const small = document.createElement("canvas");
    small.width = small.height = Math.floor(SIZE / 6);
    const sm = small.getContext("2d")!;
    sm.imageSmoothingEnabled = false;
    sm.drawImage(src, 0, 0, small.width, small.height);
    const d = down.getContext("2d")!;
    d.imageSmoothingEnabled = false;
    d.drawImage(small, 0, 0, SIZE, SIZE);
  }

  // 2 — quantized
  const quant = makeCanvas();
  {
    const q = quant.getContext("2d")!;
    q.drawImage(src, 0, 0);
    const img = q.getImageData(0, 0, SIZE, SIZE);
    const d = img.data;
    const step = 96;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      d[i]     = Math.floor(d[i] / step) * step + step / 2;
      d[i + 1] = Math.floor(d[i + 1] / step) * step + step / 2;
      d[i + 2] = Math.floor(d[i + 2] / step) * step + step / 2;
    }
    q.putImageData(img, 0, 0);
  }

  // 3 — Sobel edges on the alpha-weighted luminance
  const edges = makeCanvas();
  {
    const img = s.getImageData(0, 0, SIZE, SIZE).data;
    const gray = new Float32Array(SIZE * SIZE);
    for (let i = 0, j = 0; i < img.length; i += 4, j++) {
      gray[j] = img[i + 3]; // stroke coverage (alpha) is the signal on a transparent canvas
    }
    const out = new ImageData(SIZE, SIZE);
    const o = out.data;
    for (let y = 1; y < SIZE - 1; y++) {
      for (let x = 1; x < SIZE - 1; x++) {
        const i = y * SIZE + x;
        const gx =
          -gray[i - SIZE - 1] - 2 * gray[i - 1] - gray[i + SIZE - 1] +
           gray[i - SIZE + 1] + 2 * gray[i + 1] + gray[i + SIZE + 1];
        const gy =
          -gray[i - SIZE - 1] - 2 * gray[i - SIZE] - gray[i - SIZE + 1] +
           gray[i + SIZE - 1] + 2 * gray[i + SIZE] + gray[i + SIZE + 1];
        const mag = Math.min(255, Math.hypot(gx, gy) * 1.5);
        const k = i * 4;
        o[k] = p.edge[0]; o[k + 1] = p.edge[1]; o[k + 2] = p.edge[2];
        o[k + 3] = mag;
      }
    }
    edges.getContext("2d")!.putImageData(out, 0, 0);
  }

  // 4 — rotated 90°
  const rot = makeCanvas();
  {
    const r = rot.getContext("2d")!;
    r.translate(SIZE / 2, SIZE / 2);
    r.rotate(Math.PI / 2);
    r.translate(-SIZE / 2, -SIZE / 2);
    r.drawImage(src, 0, 0);
  }

  return [src, down, quant, edges, rot];
}

const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stages = buildStages(theme);
    const pal = PALETTE[theme];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawPill = (label: string) => {
      ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      const w = ctx.measureText(label).width + 24;
      const h = 22;
      const x = (SIZE - w) / 2;
      const y = SIZE - 34;
      ctx.fillStyle = pal.pillFill;
      ctx.strokeStyle = pal.pillStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.pillText;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, SIZE / 2, y + h / 2);
    };

    const frame = (raw: number) => {
      const n = stages.length;
      const idx = Math.floor(raw) % n;
      const blend = raw - Math.floor(raw);
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.globalAlpha = 1;
      ctx.drawImage(stages[idx], 0, 0);
      ctx.globalAlpha = blend;
      ctx.drawImage(stages[(idx + 1) % n], 0, 0);
      ctx.globalAlpha = 1;
      drawPill(LABELS[idx]);
    };

    if (reduce) {
      frame(0);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const SECONDS_PER_STAGE = 1.6;
    const loop = (now: number) => {
      frame(Math.max(0, now - start) / 1000 / SECONDS_PER_STAGE);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Animation of an image being downsampled, quantized, edge-detected and rotated"
      className="absolute inset-0 h-full w-full"
    />
  );
};

/* ==================================================================
 * Floating chip — positioned relative to the square stage, so it stays
 * attached to the animation at every screen width.
 * ================================================================== */
const Chip: React.FC<{
  icon: React.ElementType;
  label: string;
  position: string;
  float: "animate-float-slow" | "animate-float-med";
  delay?: string;
}> = ({ icon: Icon, label, position, float, delay = "" }) => (
  <div
    className={`absolute hidden items-center gap-1.5 rounded-full border border-slate-200 bg-surface px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm sm:flex ${position} ${float} ${delay}`}
  >
    <Icon size={12} className="text-brand-600" />
    {label}
  </div>
);

/* ==================================================================
 * Page
 * ================================================================== */
const STATS = [
  { n: modules.length, l: "Modules", icon: FlaskConical, tone: "text-brand-600 bg-brand-50" },
  { n: experiments.length, l: "Experiments", icon: BookOpen, tone: "text-violet-600 bg-violet-50" },
  { n: "PDF", l: "Downloadable lab reports", icon: Download, tone: "text-emerald-600 bg-emerald-50" },
];

const STEPS = [
  { icon: BookOpen, t: "Read the idea", d: "A short theory section with the formula and the intuition behind it." },
  { icon: SlidersHorizontal, t: "Play with it", d: "Move sliders and watch the before/after canvases update instantly." },
  { icon: Code2, t: "Reproduce it", d: "Copy the OpenCV / NumPy reference code and run it on your machine." },
  { icon: FileDown, t: "Take it with you", d: "Download the whole experiment as a printable PDF lab report." },
];

export const Home: React.FC = () => (
  <div>
    {/* ============== HERO ============== */}
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-page">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-slate-300) 1px, transparent 1px), linear-gradient(90deg, var(--color-slate-300) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="page-container relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <div className="text-center lg:text-left">
            <span className="eyebrow animate-fade-up">
              <Sparkles size={14} /> Interactive learning · No setup
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl animate-fade-up delay-100">
              Learn{" "}
              <span className="animate-gradient bg-gradient-to-r from-brand-600 via-violet-600 to-emerald-500 bg-clip-text text-transparent">
                Digital Image Processing
              </span>
              <span className="mt-2 block text-2xl font-semibold text-slate-700 sm:text-4xl">
                by doing.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0 animate-fade-up delay-200">
              {APP_DESCRIPTION}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start animate-fade-up delay-300">
              <Link to="/modules" className="btn-primary">
                Start exploring <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-secondary">
                How it works
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 lg:justify-start animate-fade-in delay-500">
              <li className="inline-flex items-center gap-2">
                <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-emerald-500 text-emerald-500" />
                {experiments.length} experiments live
              </li>
              <li>{modules.length} modules</li>
              <li>Runs in your browser</li>
            </ul>
          </div>

          {/* Animated stage */}
          <div className="flex justify-center lg:justify-end animate-fade-up delay-300">
            <div className="relative aspect-square w-full max-w-[22rem] sm:max-w-[26rem]">
              {/* soft glow + orbits, all clipped to the stage */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-brand-400/40 via-violet-400/25 to-emerald-400/30 blur-3xl" />
              <div className="absolute inset-0 rounded-full border border-brand-200/70 animate-float-slow" />
              <div className="absolute inset-8 rounded-full border border-emerald-200/60 animate-float-med" />

              <div className="absolute inset-6 sm:inset-8">
                <HeroCanvas />
              </div>

              <Chip icon={Binary}   label="Quantize"     position="left-0 top-6"      float="animate-float-slow" />
              <Chip icon={Cpu}      label="OpenCV ready" position="right-0 top-2"     float="animate-float-med"  delay="delay-700" />
              <Chip icon={Palette}  label="HSV"          position="-left-2 top-[42%]" float="animate-float-slow" delay="delay-300" />
              <Chip icon={Waves}    label="Sobel"        position="-right-2 top-[48%]" float="animate-float-med" delay="delay-200" />
              <Chip icon={Layers}   label="Morphology"   position="bottom-14 left-0"  float="animate-float-med"  delay="delay-400" />
              <Chip icon={Scissors} label="Segment"      position="bottom-6 right-2"  float="animate-float-slow" delay="delay-500" />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ============== STATS ============== */}
    <section className="page-container">
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map(({ n, l, icon: Icon, tone }, i) => (
          <Card key={l} className={`flex items-center gap-4 animate-fade-up ${DELAY[i]}`}>
            <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${tone}`}>
              <Icon size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold tabular-nums text-slate-900">{n}</div>
              <div className="text-sm text-slate-600">{l}</div>
            </div>
          </Card>
        ))}
      </div>
    </section>

    {/* ============== MODULES ============== */}
    <section className="page-container mt-20">
      <div className="section-head">
        <h2 className="section-title text-3xl">Explore by module</h2>
        <p className="mt-3 text-slate-600">
          Six modules that follow the standard DIP syllabus, from pixels to segmentation.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => {
          const count = m.experimentIds.length;
          return (
            <Link
              key={m.id}
              to={`/modules/${m.id}`}
              className="card group flex h-full flex-col gap-4 p-5 hover:border-brand-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${m.color} text-lg font-bold text-white`}>
                  {m.title.charAt(0)}
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {count > 0 ? `${count} experiment${count === 1 ? "" : "s"}` : "Coming soon"}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 group-hover:text-brand-700">{m.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{m.description}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-600">
                Open module <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>

    {/* ============== HOW IT WORKS ============== */}
    <section className="page-container mt-20">
      <div className="section-head">
        <h2 className="section-title text-3xl">Every experiment, same four moves</h2>
        <p className="mt-3 text-slate-600">
          Whichever technique you open, you always know where to look.
        </p>
      </div>

      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(({ icon: Icon, t, d }, i) => (
          <li key={t}>
            <Card className="h-full space-y-3">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon size={18} />
                </div>
                <span className="font-mono text-sm font-semibold text-slate-400">0{i + 1}</span>
              </div>
              <h3 className="font-semibold text-slate-900">{t}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{d}</p>
            </Card>
          </li>
        ))}
      </ol>
    </section>

    {/* ============== FEATURED EXPERIMENTS ============== */}
    <section className="page-container mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="section-title text-3xl">Start with the basics</h2>
          <p className="mt-2 text-slate-600">The first six experiments, in syllabus order.</p>
        </div>
        <Link to="/modules" className="btn-secondary">
          All experiments <ArrowRight size={16} />
        </Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {experiments.slice(0, 6).map((e) => (
          <ExperimentCard key={e.id} experiment={e} />
        ))}
      </div>
    </section>

    <section className="page-container mt-20">
      <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Main Description */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              About The Platform
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Digital Image Processing Virtual Lab
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              An interactive learning platform designed to strengthen fundamental concepts for undergraduate students. Through guided experiments, theoretical overviews, and self-evaluation modules, students can explore key image processing principles in real time.
            </p>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-sm text-amber-900">
              <strong className="font-semibold text-amber-950">Learning Focus:</strong> The goal of this lab is conceptual clarity and experimentation, not programming or writing code. Please review the background material and procedures prior to running simulations for the best experience.
            </div>
          </div>

          {/* Mentorship & Credits */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10">
            {/* Faculty Advisor */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Mentors & Guidance
              </h3>
              <div className="mt-2">
                <p className="text-base font-semibold text-slate-900">Dr. A. J. Shikalgar</p>
                <p className="text-xs font-medium text-slate-500">Controller of Examination, ADCET</p>
              </div>
            </div>

            {/* Student Creators */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Created & Developed By
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-slate-800">
                <a
                  href="https://github.com/siddhantkore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-brand-700 transition-colors hover:text-brand-800 hover:underline"
                >
                  Siddhant Kore
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="https://github.com/HarshadJamdar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-brand-700 transition-colors hover:text-brand-800 hover:underline"
                >
                  Harshad Jamdar
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="https://github.com/SumeetBhosale17/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-brand-700 transition-colors hover:text-brand-800 hover:underline"
                >
                  Sumeet Bhosale
                </a>
              </div>
            </div>

            {/* Textbooks */}
            <div className="border-t border-slate-200/80 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Primary References
              </h3>
              <ul className="mt-2 space-y-1 text-xs leading-normal text-slate-600">
                <li>1. <em>Digital Image Processing (3rd Ed.)</em> – R. C. Gonzalez & R. E. Woods</li>
                <li>2. <em>Fundamentals of Digital Image Processing</em> – A. K. Jain</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ============== CTA ============== */}
    <section className="page-container mt-20">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-[#154de1] px-6 py-12 text-center text-white sm:px-12">
        <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-emerald-300/20 blur-2xl" />
        <h2 className="relative text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to see what a pixel can do?
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-white/85">
          Open any experiment, drop in your own image, and start experimenting. No account, no install.
        </p>
        <div className="relative mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/modules" className="btn bg-white font-semibold text-[#154de1] hover:bg-white/90">
            Browse modules <ArrowRight size={16} />
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border border-white/40 text-white hover:bg-white/10"
          >
            View source
          </a>
        </div>
      </div>
    </section>
  </div>
);
