# Contributing to Pixel-Lab

Thank you for helping improve **Pixel-Lab**. Contributions such as bug fixes, UI refinements, new Digital Image Processing (DIP) experiments, and theory/reference updates are welcome.

## Local Setup

Requires **Node.js 18+**.

```bash
git clone https://github.com/siddhantkore/Pixel-Lab.git
cd Pixel-Lab
npm install
npm run dev
```

Before opening a pull request, verify linting and production build pass:

```bash
npm run lint
npm run build
```

## Adding an Experiment

1. **Create metadata & theory:** Add `src/content/experiments/<id>.json` following the `Experiment` interface in `src/types/index.ts` and assign an existing `moduleId` (`m1`–`m6` in `src/data/modules.ts`).
2. **Build the interactive lab:** Add `src/experiments/<Name>Lab.tsx` using `LabShell` and `useImageProcessor` so image processing runs locally in the browser.
3. **Register the lab:** Map `"e-<id>": <Name>Lab` in `src/experiments/registry.ts`.

## Pull Request Guidelines

- Keep changes focused and minimal; avoid unrelated refactoring.
- Ensure all processing stays client-side (no external image uploads) and works in both light and dark themes.
- Include a short summary of what changed and screenshots/GIFs for UI changes.
- All contributions are accepted under the project's [LICENSE](./LICENSE).
