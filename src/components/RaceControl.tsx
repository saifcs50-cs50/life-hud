import { Zap, TrendingUp, Wind, Flag, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { GlassCard } from "./GlassCard";
import { useTelemetryEngine } from "../lib/useTelemetryEngine";
import { formatDay } from "../lib/history";
import { useDailyLogStore } from "../store/dailyLogStore";
import { RIVAL_BASE_SCALE, SLIPSTREAM_MULTIPLIER } from "../lib/gamification";

interface RaceBarProps {
  label: string;
  hours: number;
  colorClass: string;
  max: number;
}

function RaceBar({ label, hours, colorClass, max }: RaceBarProps) {
  const pct = max > 0 ? Math.min(100, (hours / max) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 shrink-0 text-xs font-medium text-ink-500">
        {label}
      </span>
      <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-white/5">
        <div
          className={clsx(
            "h-full rounded-full transition-all duration-500",
            colorClass,
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="font-tele w-14 shrink-0 text-right text-xs text-ink-300">
        {hours.toFixed(1)}h
      </span>
    </div>
  );
}

export function RaceControl() {
  const telemetry = useTelemetryEngine();
  const update = useDailyLogStore((s) => s.update);

  if (!telemetry) {
    return (
      <GlassCard className="flex h-40 items-center justify-center">
        <p className="font-tele text-sm text-ink-700">
          Loading…
        </p>
      </GlassCard>
    );
  }

  const {
    todayHours,
    pastBest,
    rival,
    streak,
    multiplier,
    slipstream,
    blackFlag,
    todayXP,
    totalXP,
    mascot,
    fastestLap,
    todayLog,
  } = telemetry;

  const maxHours = Math.max(todayHours, pastBest, rival, 1);
  const aheadOfRival = todayHours - rival;

  return (
    <GlassCard className="p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink-100">
          Today vs your past self
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {slipstream && (
            <span className="glow-streak flex items-center gap-1.5 rounded-full border border-streak-500/40 bg-streak-500/10 px-3 py-1 text-xs font-medium text-streak-300">
              <Wind className="h-3.5 w-3.5" /> Hot streak, ×{SLIPSTREAM_MULTIPLIER} XP
            </span>
          )}
          {blackFlag && (
            <span className="glow-throttle flex items-center gap-1.5 rounded-full border border-throttle-500/40 bg-throttle-500/10 px-3 py-1 text-xs font-medium text-throttle-300">
              <Flag className="h-3.5 w-3.5" /> 3 missed days, rival raised
            </span>
          )}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            aria-pressed={!!todayLog?.drsActive}
            title="Doubles the XP your study hours earn today"
            onClick={() => update({ drsActive: !todayLog?.drsActive })}
            className={clsx(
              "flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              todayLog?.drsActive
                ? "glow-amber border-amber-400/40 bg-amber-500/10 text-amber-300"
                : "border-white/10 bg-white/[0.02] text-ink-500 hover:bg-white/[0.05]",
            )}
          >
            <Zap className="h-3.5 w-3.5" /> Double study XP
          </motion.button>
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-2.5">
        <RaceBar
          label="Today"
          hours={todayHours}
          colorClass="bg-telemetry-400"
          max={maxHours}
        />
        <RaceBar
          label="Best day"
          hours={pastBest}
          colorClass="bg-ink-500"
          max={maxHours}
        />
        <RaceBar
          label="Rival"
          hours={rival}
          colorClass="bg-throttle-400"
          max={maxHours}
        />
      </div>
      <p className="font-tele mb-1 text-xs text-ink-300">
        {rival === 0
          ? "No earlier days yet. Log today and tomorrow's bars will have something to race."
          : aheadOfRival >= 0
            ? `${aheadOfRival.toFixed(1)}h ahead of the rival`
            : `${Math.abs(aheadOfRival).toFixed(1)}h behind the rival`}
      </p>
      <p className="mb-6 text-xs text-ink-500">
        Best day is your top total from the last 7 days. The rival is your
        7-day average plus {Math.round((RIVAL_BASE_SCALE - 1) * 1000) / 10}%.
      </p>

      <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-5 sm:grid-cols-4">
        <div>
          <p className="mb-1 flex items-center gap-1.5 text-xs font-medium tracking-wide text-ink-500 uppercase">
            <TrendingUp className="h-3.5 w-3.5" /> Streak
          </p>
          <p className="font-tele text-xl text-ink-100">
            {streak}d{" "}
            <span className="text-sm text-streak-400">
              ×{multiplier.toFixed(2)}
            </span>
          </p>
          <p className="mt-0.5 text-[11px] text-ink-500">
            all 4 must-dos, in a row
          </p>
        </div>
        <div>
          <p className="mb-1 text-xs font-medium tracking-wide text-ink-500 uppercase">
            XP today
          </p>
          <p className="font-tele text-xl text-telemetry-300">{todayXP}</p>
        </div>
        <div>
          <p className="mb-1 text-xs font-medium tracking-wide text-ink-500 uppercase">
            XP total
          </p>
          <p className="font-tele text-xl text-ink-100">{totalXP}</p>
        </div>
        <div>
          <p className="mb-1 text-xs font-medium tracking-wide text-ink-500 uppercase">
            {mascot.stage.name}
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-telemetry-400"
              style={{ width: `${mascot.pct}%` }}
            />
          </div>
        </div>
      </div>

      {fastestLap && (
        <div className="mt-5 flex items-center gap-2 border-t border-white/5 pt-4 text-xs text-amber-300">
          <Trophy className="h-4 w-4" />
          <span className="font-tele">
            Most focused day this week: {formatDay(fastestLap.date)},{" "}
            {fastestLap.productive.toFixed(1)}h productive,{" "}
            {fastestLap.unproductive.toFixed(1)}h unproductive
          </span>
        </div>
      )}
    </GlassCard>
  );
}
