import React from "react";
import { Link } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import {
  APP_NAME,
  APP_TAGLINE,
  DEPARTMENT,
  ISSUES_URL,
  REPO_URL,
} from "../../lib/constants";
import { modules } from "../../data/modules";
import { GithubIcon } from "../common/GithubIcon";

const linkCls =
  "text-slate-600 transition-colors hover:text-brand-700";

export const Footer: React.FC = () => (
  <footer className="mt-20 border-t border-slate-200 bg-surface">
    <div className="page-container py-12">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-[#154de1] text-white">
              <FlaskConical size={20} />
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              {APP_NAME}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
            {APP_TAGLINE}. Learn by manipulating real pixels — right in your
            browser, with nothing to install.
          </p>
        </div>

        {/* Modules */}
        <nav aria-label="Modules" className="lg:col-span-5">
          <h3 className="text-sm font-semibold text-slate-900">Modules</h3>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
            {modules.map((m) => (
              <li key={m.id}>
                <Link to={`/modules/${m.id}`} className={linkCls}>
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Project */}
        <nav aria-label="Project" className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-slate-900">Project</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/about" className={linkCls}>About</Link></li>
            <li><Link to="/modules" className={linkCls}>All experiments</Link></li>
            <li>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1.5`}>
                <GithubIcon size={14} /> Source on GitHub
              </a>
            </li>
            <li>
              <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
                Report an issue
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {APP_NAME}. {DEPARTMENT}
        </p>
        <p>All processing runs locally in your browser.</p>
      </div>
    </div>
  </footer>
);
