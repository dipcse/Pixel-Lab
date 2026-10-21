export interface Experiment {
  id: string;
  moduleId: string;
  title: string;
  aim: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  sampleImage?: string;
  coreConcept: string;
  formula: string;
  intuition: string;
  procedure: string[];
  theory: string;
  pythonCode: string;
  thinkAbout: string[];
  applications: string[];
  resources: Resource[];
}

export interface Resource {
  type: "paper" | "ppt" | "blog" | "video" | "docs";
  title: string;
  url: string;
  source?: string;
  year?: number | string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Tailwind gradient classes, e.g. "from-sky-500 to-blue-600" */
  color: string;
  experimentIds: string[];
}

/** A canvas operation that can be applied by `useImageProcessor`. */
export interface Operation {
  id?: string;
  label?: string;
  apply: (
    canvas: HTMLCanvasElement,
    params: Record<string, any>
  ) => void | Promise<void>;
}
