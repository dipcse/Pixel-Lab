import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Library,
  Rocket,
  Sparkles,
  Users,
  ArrowRight,
  Bug,
  HelpCircle,
  Plus,
} from "lucide-react";
import { GithubIcon } from "../components/common/GithubIcon";
import { Card } from "../components/common/Card";
import { APP_DESCRIPTION, ISSUES_URL, REPO_URL } from "../lib/constants";
import { modules } from "../data/modules";
import { experiments } from "../lib/experiments";

const DELAY = [
  "delay-100", "delay-200", "delay-300", "delay-400", "delay-500", "delay-600", "delay-700",
] as const;

const STATS = [
  { n: modules.length, l: "Curated modules", icon: FlaskConical, tone: "text-brand-600 bg-brand-50" },
  { n: experiments.length, l: "Interactive experiments", icon: BookOpen, tone: "text-violet-600 bg-violet-50" },
  { n: "100%", l: "Browser · no install", icon: Cpu, tone: "text-emerald-600 bg-emerald-50" },
];

const PARTS = [
  { icon: BookOpen,     t: "Theory & concept", d: "What it is, why it matters, and the formula laid out next to the intuition." },
  { icon: Layers,       t: "Procedure",        d: "Numbered steps that map directly onto the live lab." },
  { icon: FlaskConical, t: "Interactive lab",  d: "Live sliders and before/after canvases — the heart of the site." },
  { icon: Code2,        t: "Python code",      d: "Copy-paste reference using OpenCV and NumPy." },
  { icon: HelpCircle,   t: "Think about it",   d: "Reflection questions to consolidate the idea." },
  { icon: Library,      t: "Applications & reading", d: "Where the technique is used, plus papers, slides and docs." },
];

const AUDIENCE = [
  { icon: GraduationCap, t: "Students",      d: "Undergrad or postgrad — a lab companion for your DIP course." },
  { icon: Users,         t: "Instructors",   d: "Ready-made interactive demos for lectures and assignments." },
  { icon: Rocket,        t: "Self-learners", d: "Anyone curious about how image processing actually works." },
];

const TECH = ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Canvas 2D", "jsPDF"];

const FAQ = [
  { q: "Do I need to install anything?", a: "No. Everything runs in your browser. Just open a module and start experimenting." },
  { q: "Does my image leave my device?", a: "No. All processing happens locally on your machine — nothing is uploaded anywhere." },
  { q: "Can I download the lab report?", a: "Yes. Every experiment has a download button that generates a printable PDF with theory, code and resources." },
  { q: "Is the source code available?", a: "Yes — the project is open on GitHub, and each experiment also ships copy-paste Python (OpenCV / NumPy) so you can reproduce the result locally on any image." },
  { q: "Can I use this in a course?", a: "Yes. It is designed as a companion to any standard Digital Image Processing syllabus (Gonzalez & Woods, Jain, etc.)." },
];

export const About: React.FC = () => (
  <div className="pb-4">
    {/* ---------- Hero ---------- */}
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-page">
      <div className="page-container py-16 text-center sm:py-20 animate-fade-up">
        <span className="eyebrow">
          <Sparkles size={14} /> About Pixel-Lab
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          A virtual lab for the way you actually learn.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {APP_DESCRIPTION}
        </p>
      </div>
    </section>

    <div className="page-container space-y-20 pt-12 sm:pt-16">
      {/* ---------- Mission ---------- */}
      <section className="grid gap-6 md:grid-cols-2">
        <Card className="h-full space-y-3 animate-fade-up">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700">
            <Rocket size={20} />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Why we built this</h2>
          <p className="text-sm leading-relaxed text-slate-700">
            Traditional DIP labs make you install Python, OpenCV and a notebook, then debug the
            environment before you ever touch an image. We wanted the opposite: open a browser,
            choose an experiment, and start manipulating pixels in the first 30 seconds.
          </p>
        </Card>

        <Card className="h-full space-y-3 animate-fade-up delay-100">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
            <GraduationCap size={20} />
          </div>
          <h2 className="text-lg font-bold text-slate-900">What you'll learn</h2>
          <ul className="list-inside list-disc space-y-1.5 text-sm leading-relaxed text-slate-700">
            <li>Theory, formula and intuition for each technique</li>
            <li>How parameters actually change the output — live</li>
            <li>Reference Python code that reproduces the lab locally</li>
            <li>Real-world applications and further reading</li>
          </ul>
        </Card>
      </section>

      {/* ---------- Numbers ---------- */}
      <section className="grid gap-4 sm:grid-cols-3">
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
      </section>

      {/* ---------- Anatomy of an experiment ---------- */}
      <section>
        <div className="section-head">
          <h2 className="section-title text-3xl">Every experiment is a self-contained lesson</h2>
          <p className="mt-3 text-slate-600">
            The same structure across the board — you always know where to look.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PARTS.map(({ icon: Icon, t, d }, i) => (
            <Card key={t} className={`h-full space-y-2 animate-fade-up ${DELAY[i]}`}>
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700">
                <Icon size={18} />
              </div>
              <h3 className="font-semibold text-slate-900">{t}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ---------- Audience ---------- */}
      <section>
        <div className="section-head">
          <h2 className="section-title text-3xl">Who is this for?</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {AUDIENCE.map(({ icon: Icon, t, d }, i) => (
            <Card key={t} className={`h-full space-y-2 animate-fade-up ${DELAY[i]}`}>
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-violet-50 text-violet-700">
                <Icon size={18} />
              </div>
              <h3 className="font-semibold text-slate-900">{t}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ---------- Tech ---------- */}
      <section>
        <div className="section-head">
          <h2 className="section-title text-3xl">Built with boring, reliable tools</h2>
          <p className="mt-3 text-slate-600">
            No server. No database. No login. Just static files served from a CDN.
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TECH.map((t) => (
            <li
              key={t}
              className="rounded-lg border border-slate-200 bg-surface px-3 py-3 text-center text-xs font-medium text-slate-700"
            >
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mx-auto w-full max-w-3xl">
        <h2 className="section-title text-center text-3xl">FAQ</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group rounded-lg border border-slate-200 bg-surface">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
                <span className="font-medium text-slate-800">{q}</span>
                <Plus size={16} className="shrink-0 text-slate-400 transition-transform group-open:rotate-45" />
              </summary>
              <div className="px-4 pb-4 text-sm leading-relaxed text-slate-600">{a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Contribute / contact + CTA ---------- */}
      <section className="rounded-2xl border border-slate-200 bg-surface px-6 py-12 text-center sm:px-12">
        <h2 className="section-title text-3xl">Questions, feedback or a new experiment idea?</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Open an issue or send a pull request — contributions and corrections are welcome.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <GithubIcon size={16} /> View on GitHub
          </a>
          <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <Bug size={16} /> Report an issue
          </a>
          <Link to="/modules" className="btn-primary">
            Start with Module 1 <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  </div>
);
