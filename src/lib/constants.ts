export const APP_NAME = "Pixel-Lab";
export const APP_TAGLINE = "Virtual Lab for Digital Image Processing";
export const APP_DESCRIPTION =
  "Interactive, browser-based experiments in Digital Image Processing with live parameters, Python reference code, and curated research resources.";

export const DEFAULT_SAMPLE = "/samples/cameraman.png";
export const REPO_URL = "https://github.com/siddhantkore/Pixel-Lab";
export const ISSUES_URL = `${REPO_URL}/issues`;
export const DEPARTMENT = "Department of Computer Science & Engineering, ADCET";

/**
 * Sample images that actually exist in /public/samples. Experiments that
 * reference any other file (circuit, pollen, spine …) fall back to
 * DEFAULT_SAMPLE instead of showing blank canvases. Add a file to
 * public/samples and list it here to enable it.
 */
export const AVAILABLE_SAMPLES = [
  "/samples/cameraman.png",
  "/samples/coins.png",
  "/samples/lena.png",
];
