import { useTelemetryEngine } from "../lib/useTelemetryEngine";
import { formatDay } from "../lib/history";
import { RIVAL_BASE_SCALE } from "../lib/gamification";

/** Streak, XP and the week's most focused day as plain rows. */
export function ScoreRows() {
  const telemetry = useTelemetryEngine();
  if (!telemetry) return null;

  const { streak, multiplier, todayXP, totalXP, mascot, fastestLap } = telemetry;
  const rows: Array<[string, string]> = [
    ["Streak", `${streak} d  ×${multiplier.toFixed(2)}`],
    ["XP today", String(todayXP)],
    ["XP total", String(totalXP)],
    ["Companion", `${mascot.stage.name}, ${Math.round(mascot.pct)}%`],
  ];
  if (fastestLap) {
    rows.push(["Most focused day", `${formatDay(fastestLap.date)}, ${fastestLap.productive.toFixed(1)} h`]);
  }

  return (
    <section aria-labelledby="score">
      <h2 id="score" className="mb-2 text-lg">Score</h2>
      <dl className="grid gap-x-16 md:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex min-h-12 items-center justify-between gap-3 border-b border-carbon-600 text-xl">
            <dt className="font-medium">{label}</dt>
            <dd className="font-tele text-right font-extrabold whitespace-pre-wrap">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-ink-500">
        Best is your top total from the last 7 days. The rival is your 7-day average plus{" "}
        {Math.round((RIVAL_BASE_SCALE - 1) * 1000) / 10}%. A streak counts days with all 4 must-dos.
      </p>
    </section>
  );
}
