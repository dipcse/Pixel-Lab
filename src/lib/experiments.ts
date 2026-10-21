import type { Experiment } from "../types";

const modules = import.meta.glob<Experiment>(
  "../content/experiments/*.json",
  { eager: true, import: "default" }
);

/**
 * Syllabus order from Experiments_PDF (0 → 12).
 *
 * The remaining interactive topics are kept after the numbered practicals so
 * they never interrupt the order of the supplied experiment sequence.
 */
export const EXPERIMENT_ORDER = [
  "e-setup",      // 0 — Environment setup
  "e-io-geo",     // 1 — Image I/O and geometric operations
  "e-pix-chan",   // 2 — Individual pixel/channel operations
  "e-sq",         // 3 — Sampling and quantization
  "e-arith-bit",  // 4 — Mathematical and geometric operations
  "e-point-proc", // 5 — Point transformations
  "e-hist",       // 6 — Histogram equalization and matching
  "e-spat-filt",  // 7 — Spatial domain filtering
  "e-color-proc", // 8 — RGB to HSI transformation
  "e-sharp-edge", // 9 — Edge detection
  "e-seg-tech",   // 11 — Image segmentation
  "e-morph",      // 12 — Morphological image processing
  "e-pix-rel",    // Additional interactive topic
  "e-noise-rest", // Additional interactive topic
] as const;

const EXPERIMENT_RANK: ReadonlyMap<string, number> = new Map(
  EXPERIMENT_ORDER.map((id, index) => [id, index])
);

const rank = (id: string) =>
  EXPERIMENT_RANK.get(id) ?? EXPERIMENT_ORDER.length;

export const experiments: Experiment[] = Object.values(modules).sort(
  (a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id)
);

export const getExperiment = (id: string) =>
  experiments.find((e) => e.id === id);

export const getExperimentsByModule = (moduleId: string) =>
  experiments.filter((e) => e.moduleId === moduleId);

/** One-based display position used by experiment cards throughout the app. */
export const getExperimentSequence = (id: string) => {
  const sequence = EXPERIMENT_RANK.get(id);
  return sequence === undefined ? undefined : sequence + 1;
};