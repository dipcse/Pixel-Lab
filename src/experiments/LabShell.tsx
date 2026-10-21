import React from "react";

/**
 * Shared layout for every experiment's live lab.
 *
 *   ┌───────────────────────────────┬────────────┐
 *   │ stages (canvases / plots)     │ controls   │
 *   └───────────────────────────────┴────────────┘
 *
 * - Controls get a fixed-width column on large screens so the workspace
 *   starts at the same x-position in every experiment.
 * - `minmax(0, 1fr)` stops wide canvases from pushing the grid wider.
 * - On small screens the stages come first, controls underneath.
 */
export const LabShell: React.FC<{
  title: string;
  controls: React.ReactNode;
  children: React.ReactNode; // stage panels
}> = ({ title, controls, children }) => (
  <div
    role="group"
    aria-label={title}
    className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem] items-start"
  >
    <div className="min-w-0 space-y-4">{children}</div>
    <div className="min-w-0 space-y-4">{controls}</div>
  </div>
);

/**
 * Grid of stage panels. Use for experiments whose pipeline has more than
 * the usual Original → Processed pair (e.g. histogram plots, 3 stages).
 */
export const StageGrid: React.FC<{
  columns?: 1 | 2 | 3;
  className?: string;
  children: React.ReactNode;
}> = ({ columns = 2, className = "", children }) => {
  const cols = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
  }[columns];
  return <div className={`grid gap-4 ${cols} ${className}`}>{children}</div>;
};
