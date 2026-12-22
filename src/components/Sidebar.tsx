import { NavLink } from "react-router-dom";
import { clsx } from "clsx";
import { Leaf, FlaskConical, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { useUiStore } from "../store/uiStore";
import { useDailyLogStore } from "../store/dailyLogStore";
import { isDemoMode } from "../lib/db";
import { enterDemo, exitDemo } from "../lib/demo";
import { AudioControl } from "./AudioControl";
import { CheckeredFlagButton } from "./CheckeredFlagButton";

const NAV_ITEMS = [
  { to: "/", label: "Today", end: true },
  { to: "/trackers", label: "Trackers" },
  { to: "/boss-fights", label: "Exams" },
  { to: "/trophy-room", label: "Trophies" },
  { to: "/qualifying", label: "Week" },
  { to: "/reports", label: "Reports" },
];

const ROW =
  "flex min-h-11 items-center justify-between rounded-xl border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-400";
const ROW_OFF = "border-white/5 bg-white/[0.02] text-ink-500 hover:bg-white/[0.05]";

function Settings() {
  const ecoMode = useUiStore((s) => s.ecoMode);
  const toggleEcoMode = useUiStore((s) => s.toggleEcoMode);
  const demo = isDemoMode();

  return (
    <div className="grid gap-2 sm:grid-cols-3">
      <AudioControl />
      <button
        type="button"
        aria-pressed={ecoMode}
        onClick={toggleEcoMode}
        title="Turns off the 3D scenes and heavy effects"
        className={clsx(
          ROW,
          ecoMode
            ? "border-streak-500/40 bg-streak-500/10 text-streak-300"
            : ROW_OFF,
        )}
      >
        <span className="flex items-center gap-2">
          <Leaf className="h-3.5 w-3.5" />
          Low power
        </span>
        <span className="font-tele text-[10px] tracking-wide">
          {ecoMode ? "ON" : "OFF"}
        </span>
      </button>
      <button
        type="button"
        aria-pressed={demo}
        onClick={demo ? exitDemo : enterDemo}
        title="Fills the app with made-up days so you can see how it works. Your own data is kept separate."
        className={clsx(
          ROW,
          demo
            ? "border-amber-400/40 bg-amber-500/10 text-amber-300"
            : ROW_OFF,
        )}
      >
        <span className="flex items-center gap-2">
          <FlaskConical className="h-3.5 w-3.5" />
          Demo data
        </span>
        <span className="font-tele text-[10px] tracking-wide">
          {demo ? "ON" : "OFF"}
        </span>
      </button>
    </div>
  );
}

const DAY_FORMAT: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" };

/** The orange header on every page: wordmark, pages, the day, settings. */
export function Sidebar() {
  const [open, setOpen] = useState(false);
  const status = useDailyLogStore((s) => s.status);
  const date = useDailyLogStore((s) => s.date);
  const day = new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", DAY_FORMAT);

  return (
    <>
      <header className="on-poster bg-poster text-carbon-950">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 pt-3 md:pt-4">
          <span className="text-lg font-black tracking-tight [font-stretch:125%]">LIFE HUD</span>

          <nav
            aria-label="Main"
            className="order-last -mx-1 flex w-full justify-between gap-2 overflow-x-auto px-1 md:order-none md:w-auto md:flex-1 md:justify-end md:gap-5"
          >
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  clsx(
                    "flex min-h-11 shrink-0 items-center border-b-4 text-sm font-extrabold md:text-base whitespace-nowrap",
                    isActive ? "border-carbon-950" : "border-transparent opacity-75 hover:opacity-100",
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="settings"
            aria-label="Settings"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center"
          >
            <SlidersHorizontal className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>

        <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm font-semibold">
          <p>
            {day}
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span role="status">
              {status === "error" ? "Can't save on this device" : status === "ready" ? "Saved on this device" : "Loading…"}
            </span>
          </p>
          <CheckeredFlagButton />
        </div>
      </header>

      {open && (
        <div id="settings" className="wrap py-4">
          <Settings />
        </div>
      )}
    </>
  );
}
