import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { GithubIcon } from "../common/GithubIcon";
import { APP_NAME, REPO_URL } from "../../lib/constants";
import { ThemeToggle } from "./ThemeToggle";

const base =
  "px-2.5 sm:px-3 py-2 rounded-md text-sm font-medium transition-colors";
const on = "bg-brand-50 text-brand-700";
const off = "text-slate-600 hover:text-slate-900 hover:bg-slate-100";

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  // "Modules" stays highlighted on module and experiment pages too.
  const modulesActive =
    pathname.startsWith("/modules") || pathname.startsWith("/experiments");

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-surface/80 backdrop-blur">
      <div className="page-container flex h-16 items-center justify-between gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${APP_NAME} home`}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-[#154de1] text-white shadow-sm">
            <FlaskConical size={20} />
          </span>
          <span className="hidden text-lg font-bold tracking-tight text-slate-900 min-[400px]:inline">
            {APP_NAME}
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="Main">
            <NavLink to="/" end className={({ isActive }) => `${base} ${isActive ? on : off}`}>
              Home
            </NavLink>
            <Link to="/modules" className={`${base} ${modulesActive ? on : off}`} aria-current={modulesActive ? "page" : undefined}>
              Modules
            </Link>
            <NavLink to="/about" className={({ isActive }) => `${base} ${isActive ? on : off}`}>
              About
            </NavLink>
          </nav>

          <span className="mx-1 hidden h-6 w-px bg-slate-200 sm:block" aria-hidden />

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pixel-Lab on GitHub"
            title="View on GitHub"
            className="hidden h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-surface text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:grid"
          >
            <GithubIcon size={17} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
