function detect(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Checked once: without WebGL the app shows its flat fallbacks and never loads three.js. */
export const hasWebGL = detect();
