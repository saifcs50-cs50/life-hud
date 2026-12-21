import { useState } from "react";
import { clsx } from "clsx";
import { GlassCard } from "../components/GlassCard";
import { Toggle } from "../components/Toggle";
import { NumberField } from "../components/NumberField";
import { BodyPanel } from "../components/BodyPanel";
import { ChecklistPills } from "../components/ChecklistPills";
import { BrainDumpBoard } from "../components/BrainDumpBoard";
import { RaceControl } from "../components/RaceControl";
import { GridWalk } from "../components/GridWalk";
import { CompanionCard } from "../components/CompanionCard";
import { TireWearCard } from "../components/TireWearCard";
import { TodaySplitChart } from "../components/charts/TodaySplitChart";
import { XPTrendChart } from "../components/charts/XPTrendChart";
import { IntroCard } from "../components/IntroCard";
import { useDailyLogStore } from "../store/dailyLogStore";
import { useUiStore } from "../store/uiStore";
import { isDemoMode } from "../lib/db";

type Tab = "today" | "more";

const TABS: Array<{ id: Tab; label: string }> = [
  { id: "today", label: "Today" },
  { id: "more", label: "Body & habits" },
];

const NON_NEGOTIABLE_ITEMS = [
  { key: "workoutDone", label: "Workout" },
  { key: "readingDone", label: "Reading 20m+" },
  { key: "journaled", label: "Journaled" },
  { key: "ateClean", label: "Ate clean" },
];

export function Dashboard() {
  const { log, status, update } = useDailyLogStore();

  const [tab, setTab] = useState<Tab>("today");
  const introDismissed = useUiStore((s) => s.introDismissed);
  const setIntroDismissed = useUiStore((s) => s.setIntroDismissed);
  const showIntro = !introDismissed && !isDemoMode();

  if (status === "error") {
    return (
      <GlassCard className="flex h-64 items-center justify-center">
        <p className="font-tele text-sm text-throttle-400">
          Couldn't open this browser's storage
        </p>
      </GlassCard>
    );
  }

  if (status === "idle" || status === "loading" || !log) {
    return (
      <GlassCard className="flex h-64 items-center justify-center">
        <p className="font-tele text-sm text-ink-700">
          Loading today…
        </p>
      </GlassCard>
    );
  }

  const toggleNonNegotiable = (key: string) => {
    const field = key as
      | "workoutDone"
      | "readingDone"
      | "journaled"
      | "ateClean";
    update({ [field]: !log[field] });
  };

  const field =
    "rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2.5 text-base text-ink-100 md:text-sm";

  return (
    <div className="flex flex-col gap-4">
      {showIntro && <IntroCard />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Dashboard sections"
          className="flex gap-1 rounded-xl border border-white/5 bg-white/[0.02] p-1"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={clsx(
                "min-h-10 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-telemetry-400",
                tab === t.id
                  ? "bg-telemetry-500/15 text-telemetry-300"
                  : "text-ink-500 hover:text-ink-100",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        {!showIntro && !isDemoMode() && (
          <button
            type="button"
            onClick={() => setIntroDismissed(false)}
            className="min-h-10 rounded-lg px-3 text-xs font-medium text-ink-500 underline-offset-4 transition-colors hover:text-ink-100 hover:underline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-telemetry-400"
          >
            How does this work?
          </button>
        )}
      </div>

      {tab === "today" ? (
        <>
          <RaceControl />

          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            <GlassCard className="flex flex-col gap-3 p-6">
              <h2 className="text-lg font-semibold text-ink-100">
                Daily must-dos
              </h2>
              <p className="text-xs text-ink-500">
                Finish all four to keep your streak going.
              </p>
              <ChecklistPills
                items={NON_NEGOTIABLE_ITEMS}
                values={{
                  workoutDone: !!log.workoutDone,
                  readingDone: !!log.readingDone,
                  journaled: !!log.journaled,
                  ateClean: !!log.ateClean,
                }}
                onToggle={toggleNonNegotiable}
              />
            </GlassCard>

            <GlassCard className="flex flex-col gap-3 p-6">
              <h2 className="text-lg font-semibold text-ink-100">
                Hours today
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <NumberField
                  label="Study"
                  suffix="hrs"
                  value={log.studyHours}
                  onChange={(v) => update({ studyHours: v })}
                />
                <NumberField
                  label="YouTube"
                  suffix="hrs"
                  value={log.youtubeHours}
                  onChange={(v) => update({ youtubeHours: v })}
                />
                <NumberField
                  label="Instagram"
                  suffix="hrs"
                  value={log.instagramHours}
                  onChange={(v) => update({ instagramHours: v })}
                />
                <NumberField
                  label="Web series"
                  suffix="hrs"
                  value={log.webSeriesHours}
                  onChange={(v) => update({ webSeriesHours: v })}
                />
              </div>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            <TodaySplitChart />
            <CompanionCard />
          </div>
        </>
      ) : (
        <>
          <GridWalk />

          <BodyPanel key={log.date} log={log} update={update} />

          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            <GlassCard className="flex flex-col gap-3 p-6">
              <h2 className="text-lg font-semibold text-ink-100">
                1% better
              </h2>
              <Toggle
                label="Better than yesterday?"
                checked={!!log.betterThanYesterday}
                onChange={(checked) => update({ betterThanYesterday: checked })}
              />
              {log.betterThanYesterday && (
                <input
                  type="text"
                  value={log.betterHow ?? ""}
                  onChange={(e) => update({ betterHow: e.target.value })}
                  placeholder="How?"
                  aria-label="How were you better than yesterday?"
                  className={field}
                />
              )}
            </GlassCard>

            <TireWearCard />

            <GlassCard className="flex flex-col gap-3 p-6">
              <h2 className="text-lg font-semibold text-ink-100">
                Late-night work
              </h2>
              <NumberField
                label="Deep work after hours"
                suffix="min"
                step={5}
                value={log.afterHoursMinutes}
                onChange={(v) => update({ afterHoursMinutes: v })}
              />
            </GlassCard>
          </div>

          <XPTrendChart />
          <BrainDumpBoard />

          <p className="font-tele text-xs text-ink-700">
            Logged {log.date}. Saved in this browser only (IndexedDB); clearing
            site data erases it.
          </p>
        </>
      )}
    </div>
  );
}
