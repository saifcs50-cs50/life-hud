import { lazy } from "react";
import { Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "./GlassCard";
import { Viewport3D } from "./Viewport3D";
import { TireWearFallback } from "./TireWearFallback";
import { useDailyLogStore } from "../store/dailyLogStore";
import { computeGripPct } from "../lib/gamification";

const TireWear3D = lazy(() => import("../three/TireWear3D").then((m) => ({ default: m.TireWear3D })));

export function TireWearCard() {
  const { log, update } = useDailyLogStore();

  if (!log) {
    return (
      <GlassCard
        blur={false}
        className="flex min-h-[240px] items-center justify-center p-6"
      >
        <p className="font-tele text-xs text-ink-700">Loading…</p>
      </GlassCard>
    );
  }

  const pitStops = log.pitStops ?? 0;
  const gripPct = computeGripPct(log);

  return (
    <GlassCard blur={false} className="flex flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-ink-100">Focus energy</h2>
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          title="Each break gives back 25% energy"
          onClick={() => update({ pitStops: pitStops + 1 })}
          className="flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 hover:bg-amber-500/20"
        >
          <Wrench className="h-3.5 w-3.5" />
          Took a break
        </motion.button>
      </div>
      <Viewport3D
        className="h-56 w-full"
        fallback={<TireWearFallback gripPct={gripPct} />}
      >
        <TireWear3D gripPct={gripPct} />
      </Viewport3D>
      <p className="font-tele text-center text-xs text-ink-500">
        {Math.round(gripPct)}% energy left, worn down by study and late-night hours
      </p>
    </GlassCard>
  );
}
