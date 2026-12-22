import { clsx } from "clsx";
import { useTelemetryEngine } from "../lib/useTelemetryEngine";
import { useDailyLogStore } from "../store/dailyLogStore";
import { SLIPSTREAM_MULTIPLIER } from "../lib/gamification";

/** What the day needs next, in one sentence that follows the big number. */
function sentence(today: number, rival: number, best: number): string {
  const gap = (to: number) => Math.max(0.1, to - today).toFixed(1);
  if (rival === 0) return "Log today and tomorrow you have a rival to beat.";
  if (today < rival) return `${gap(rival)} more and you pass your rival.`;
  if (today < best) return `Rival passed. ${gap(best)} more ties your best day.`;
  return "Your best day this week.";
}

interface MarkProps {
  label: string;
  hours: number;
  max: number;
  you?: boolean;
}

function position(hours: number, max: number) {
  const pct = `${Math.min(100, (hours / max) * 100)}%`;
  // Shifting by the same percentage keeps the mark and its label inside the track.
  return { left: pct, transform: `translateX(-${pct})` };
}

function Mark({ hours, max, you }: Omit<MarkProps, "label">) {
  return (
    <span
      aria-hidden
      style={position(hours, max)}
      className={clsx(
        "absolute top-1/2 -mt-7 h-14 transition-[left,transform] duration-500",
        you ? "z-10 -mt-9 h-[4.5rem] w-5 bg-ink-100" : "w-3 bg-carbon-950",
      )}
    />
  );
}

function Label({ label, hours, max }: MarkProps) {
  return (
    <div className="relative h-6">
      <span style={position(hours, max)} className="absolute text-base font-extrabold whitespace-nowrap">
        {label} {hours.toFixed(1)}
      </span>
    </div>
  );
}

/** The poster: today's hours huge, then where that sits against the rival and the best day. */
export function RaceHero() {
  const telemetry = useTelemetryEngine();
  const update = useDailyLogStore((s) => s.update);

  if (!telemetry) return <div className="bg-poster py-24" />;

  const { todayHours, pastBest, rival, slipstream, blackFlag, todayLog } = telemetry;
  const max = Math.max(todayHours, pastBest, rival, 1);
  const drs = !!todayLog?.drsActive;

  return (
    <section aria-label="Today against your past self" className="on-poster bg-poster pb-8 text-carbon-950">
      <div className="wrap">
        <h1 className="flex flex-col gap-x-9 gap-y-3 md:flex-row md:items-end">
          <span className="poster-type font-tele text-[clamp(11rem,54vw,21rem)]">{todayHours.toFixed(1)}</span>
          <span className="max-w-[34rem] pb-2 text-[clamp(2rem,4.2vw,3rem)] leading-[1.05] font-extrabold">
            hours today.
            <br />
            {sentence(todayHours, rival, pastBest)}
          </span>
        </h1>

        <div className="mt-10">
          <Label label="You" hours={todayHours} max={max} />
          <div className="relative my-6 h-3 bg-carbon-950">
            {rival > 0 && <Mark hours={rival} max={max} />}
            {pastBest > 0 && <Mark hours={pastBest} max={max} />}
            <Mark hours={todayHours} max={max} you />
          </div>
          {rival > 0 && <Label label="Rival" hours={rival} max={max} />}
          {pastBest > 0 && <Label label="Best" hours={pastBest} max={max} />}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
          <button
            type="button"
            aria-pressed={drs}
            onClick={() => update({ drsActive: !drs })}
            className={clsx(
              "min-h-11 border-2 border-carbon-950 px-4 font-extrabold",
              drs ? "bg-carbon-950 text-poster" : "hover:bg-carbon-950/10",
            )}
          >
            {drs ? "Double study XP is on" : "Double study XP"}
          </button>
          {slipstream && <span>Hot streak: ×{SLIPSTREAM_MULTIPLIER} XP</span>}
          {blackFlag && <span>3 missed days, so your rival got harder.</span>}
        </div>
      </div>
    </section>
  );
}
