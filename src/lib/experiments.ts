import type { Experiment } from "../types";

const modules = import.meta.glob<Experiment>(
  "../content/experiments/*.json",
  { eager: true, import: "default" }
);

/** Syllabus order. Anything not listed here is appended alphabetically. */
const ORDER = [
  "e-setup", "e-io-geo", "e-pix-chan", "e-arith-bit", "e-sq",
  "e-point-proc", "e-hist", "e-spat-filt",
  "e-pix-rel", "e-sharp-edge", "e-morph",
  "e-noise-rest", "e-color-proc", "e-seg-tech",
];
const rank = (id: string) => {
  const i = ORDER.indexOf(id);
  return i === -1 ? ORDER.length : i;
};

export const experiments: Experiment[] = Object.values(modules).sort(
  (a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id)
);

export const getExperiment = (id: string) =>
  experiments.find((e) => e.id === id);

export const getExperimentsByModule = (moduleId: string) =>
  experiments.filter((e) => e.moduleId === moduleId);