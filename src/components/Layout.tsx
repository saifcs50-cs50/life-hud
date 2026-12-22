import { lazy, Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { ErrorBoundary } from "./ErrorBoundary";
import { hasWebGL } from "../lib/webgl";
import { useDailyLogStore } from "../store/dailyLogStore";
import { useTrophyAutoUnlock } from "../lib/useTrophyAutoUnlock";
import { useUiStore } from "../store/uiStore";
import { isDemoMode, todayKey } from "../lib/db";
import { DemoBanner } from "./DemoBanner";

const Scene3DRoot = lazy(() =>
  import("../three/Scene3DRoot").then((m) => ({ default: m.Scene3DRoot })),
);

const DAY_ROLLOVER_CHECK_MS = 30_000;

const PAGES: Record<string, { title: string; line: string }> = {
  "/trackers": { title: "Trackers", line: "Everything else you want to count." },
  "/boss-fights": { title: "Exams", line: "Big tests, and how ready you are." },
  "/trophy-room": { title: "Trophies", line: "Earned by showing up." },
  "/qualifying": { title: "Week", line: "What this week has to add up to." },
  "/reports": { title: "Reports", line: "Your summary, your backup, your reset." },
};

export function Layout() {
  const hydrate = useDailyLogStore((s) => s.hydrate);
  const ecoMode = useUiStore((s) => s.ecoMode);
  const rootRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // If the tab is left open past local midnight, roll over to the new day's
  // log without needing a manual reload. dailyLogStore keys everything off
  // todayKey(), so re-hydrating just loads/creates the fresh day's row.
  useEffect(() => {
    const id = setInterval(() => {
      if (todayKey() !== useDailyLogStore.getState().date) {
        hydrate();
      }
    }, DAY_ROLLOVER_CHECK_MS);
    return () => clearInterval(id);
  }, [hydrate]);

  useTrophyAutoUnlock();

  const page = PAGES[location.pathname];

  return (
    <div ref={rootRef} className="relative flex min-h-[calc(100dvh-var(--safe-top)-var(--safe-bottom))] flex-col">
      {!ecoMode && hasWebGL && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Scene3DRoot eventSource={rootRef} />
          </Suspense>
        </ErrorBoundary>
      )}
      <Sidebar />
      {isDemoMode() && <DemoBanner />}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {page && (
              <div className="bg-poster pb-8 text-carbon-950">
                <div className="wrap">
                  <h1 className="poster-type pt-4 text-[clamp(4.5rem,17vw,11rem)]">{page.title}</h1>
                  <p className="mt-3 text-xl font-extrabold md:text-3xl">{page.line}</p>
                </div>
              </div>
            )}
            <Suspense fallback={<p className="wrap py-8 text-sm text-ink-500">Loading…</p>}>
              {/* The home page lays out its own orange band and dark sheet. */}
              {page ? (
                <div className="wrap py-8">
                  <Outlet />
                </div>
              ) : (
                <Outlet />
              )}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
