export interface ChartTheme {
  grid: string;
  axis: string;
  tooltipBg: string;
  tooltipBorder: string;
  tooltipLabel: string;
  accent: {
    telemetry: string;
    throttle: string;
    amber: string;
    streak: string;
    ink: string;
  };
}

const POSTER: ChartTheme = {
  grid: "rgba(255,243,234,0.1)",
  axis: "#a08a7c",
  tooltipBg: "#21150e",
  tooltipBorder: "#4a3a30",
  tooltipLabel: "#e2d1c5",
  accent: {
    telemetry: "#ff4b14",
    throttle: "#fff3ea",
    amber: "#ffb08f",
    streak: "#d93a07",
    ink: "#7d6759",
  },
};

/** Recharts needs literal color strings (SVG props), so it can't lean on CSS variables like the rest of the app. */
export function useChartTheme(): ChartTheme {
  return POSTER;
}
