import { useState } from "react";
import { clsx } from "clsx";
import { GlassCard } from "../components/GlassCard";
import { Toggle } from "../components/Toggle";
import { NumberField } from "../components/NumberField";
import { BodyPanel } from "../components/BodyPanel";
import { BrainDumpBoard } from "../components/BrainDumpBoard";
import { RaceHero } from "../components/RaceHero";
import { ScoreRows } from "../components/ScoreRows";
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
] as const;

const HOUR_ROWS = [
  { key: "studyHours", label: "Study" },
  { key: "youtubeHours", label: "YouTube" },
  { key: "instagramHours", label: "Instagram" },
  { key: "webSeriesHours", label: "Web series" },
] as const;

const ROW = "flex min-h-12 items-center justify-between gap-3 border-b border-carbon-600 text-xl font-medium";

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

  const field =
    "rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2.5 text-base text-ink-100 md:text-sm";

  return (
    <>
      {tab === "today" && <RaceHero />}

      <div className="wrap flex flex-col gap-8 py-6">
        {showIntro && <IntroCard />}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Dashboard sections" className="flex gap-6">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className={clsx(
                  "min-h-11 border-b-4 text-base font-extrabold",
                  tab === t.id ? "border-poster text-ink-100" : "border-transparent text-ink-500 hover:text-ink-100",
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
              className="min-h-10 text-sm font-medium text-ink-500 underline-offset-4 hover:text-ink-100 hover:underline"
            >
              How does this work?
            </button>
          )}
        </div>

      {tab === "today" ? (
        <>
          <div className="grid grid-cols-1 items-start gap-x-16 gap-y-8 md:grid-cols-2">
            <section aria-labelledby="must-dos">
              <h2 id="must-dos" className="text-lg">Daily must-dos</h2>
              <p className="mb-2 text-sm text-ink-500">All four keep your streak going.</p>
              {NON_NEGOTIABLE_ITEMS.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={!!log[key]}
                  onClick={() => update({ [key]: !log[key] })}
                  className={clsx(ROW, "w-full text-left hover:bg-carbon-800", !log[key] && "text-poster")}
                >
                  {label}
                  <span className="font-extrabold">{log[key] ? "Done" : "Not yet"}</span>
                </button>
              ))}
            </section>

            <section aria-labelledby="hours">
              <h2 id="hours" className="text-lg">Hours today</h2>
              <p className="mb-2 text-sm text-ink-500">Tap a number to change it.</p>
              {HOUR_ROWS.map(({ key, label }) => (
                <label key={key} className={ROW}>
                  {label}
                  <span className="flex items-baseline gap-1 font-extrabold">
                    <input
                      type="number"
                      inputMode="decimal"
                      step={0.1}
                      min={0}
                      max={24}
                      value={log[key] ?? ""}
                      onChange={(e) =>
                        update({ [key]: e.target.value === "" ? undefined : Number(e.target.value) })
                      }
                      placeholder="0"
                      className="font-tele h-11 w-20 bg-transparent text-right font-extrabold placeholder:text-ink-700"
                    />
                    h
                  </span>
                </label>
              ))}
            </section>
          </div>

          <ScoreRows />

          <div className="grid grid-cols-1 items-start gap-x-16 gap-y-8 lg:grid-cols-2">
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
    </>
  );
}
