# Pixel-Lab

An interactive, browser-based **Virtual Laboratory for Digital Image Processing (DIP)**. Learn core concepts by manipulating real pixels—complete with theory, live parameter controls, Python reference code, and downloadable PDF lab reports.

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-Non--Commercial-orange" />
</p>

---

## Virtual Lab Overview

Pixel-Lab removes environment setup friction so students and instructors can jump straight into **14 structured experiments across 6 modules**:

1. **Image Fundamentals** — Environment setup, I/O & geometry, pixel channels, arithmetic/bitwise ops, sampling & quantization
2. **Image Enhancement (Spatial)** — Point processing, histogram processing, spatial filtering
3. **Image Enhancement (Frequency)** — Pixel relationships, sharpening & edge detection
4. **Image Restoration** — Noise models & restoration, color image processing
5. **Morphological Processing** — Erosion, dilation, opening, closing & shape operations
6. **Segmentation & Features** — Thresholding, edge-based & region segmentation

Each virtual lab module combines:
- **Concept, Formula & Intuition** alongside step-by-step **Procedure**
- **Live Interactive Workbench** powered by Canvas 2D & OpenCV.js (100% client-side)
- **Reference Python Code** (OpenCV + NumPy) & **Think About It** reflection prompts
- **Downloadable PDF Lab Report** generated via jsPDF

## Quick Start

Requires **Node.js 18+**.

```bash
git clone https://github.com/siddhantkore/Pixel-Lab.git
cd Pixel-Lab
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build      # Type-check & production build → dist/
npm run lint       # Run ESLint
npm run preview    # Preview production build locally
```

## Project Structure

```text
src/
├── content/experiments/     # Experiment JSON definitions (theory, formulas, code)
├── data/modules.ts          # 6 DIP curriculum modules
├── experiments/             # Interactive lab components & registry.ts
├── components/              # Reusable UI (common, lab, layout)
├── hooks/                   # useImageProcessor, useTheme
├── lib/                     # imageOps, math, pdfGenerator, experiments loader
├── pages/                   # Route-level views
└── types/                   # Shared TypeScript interfaces
```

## Tech Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Canvas 2D · OpenCV.js · jsPDF

## Future Scope

Pixel-Lab is evolving from a static experiment sandbox into a complete **Virtual Lab Platform**:

- **Backend & Cloud Workspace** — Persistent storage for saved lab sessions, custom image datasets, and experiment snapshots.
- **User Management & Roles** — Authentication and role-based dashboards for Students, Instructors, and Lab Admins with course/batch management.
- **In-Browser Coding Exercises** — Guided Python/OpenCV coding challenges with automated test cases and live output comparison.
- **Assignments & Grading** — Instructor-published lab assignments, deadlines, submission portals, and evaluated lab report workflows.
- **Progress Tracking & Assessments** — Viva quizzes, experiment completion analytics, and verifiable virtual lab completion records.

## Contributing

Contributions for bug fixes, UI improvements, and new DIP experiments are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) for setup and pull request guidelines.

## License

All intellectual property rights belong to the owner (**Dr. A. J. Shikalgar**). Pixel-Lab is open-source for **personal, educational, academic, and non-commercial use**. Any commercial use or monetization requires prior written permission from the owner. See [LICENSE](./LICENSE) for full terms.
