import React from "react";
import { Link } from "react-router-dom";

export const NotFound: React.FC = () => (
  <div className="mx-auto max-w-xl px-4 py-24 text-center">
    <p className="font-mono text-sm font-semibold text-brand-600">Error</p>
    <h1 className="mt-2 text-6xl font-extrabold tracking-tight text-slate-900">404</h1>
    <p className="mt-3 text-slate-600">That page doesn't exist in Pixel-Lab.</p>
    <Link to="/" className="btn-primary mt-6">Back home</Link>
  </div>
);
