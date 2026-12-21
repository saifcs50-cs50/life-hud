import { NavLink } from "react-router-dom";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  ListChecks,
  Swords,
  Trophy,
  Flag,
  BarChart3,
  Gauge,
  Leaf,
  Sun,
  Moon,
  FlaskConical,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { useUiStore } from "../store/uiStore";
import { isDemoMode } from "../lib/db";
import { enterDemo, exitDemo } from "../lib/demo";
import { AudioControl } from "./AudioControl";

const NAV_ITEMS = [
  { to: "/", label: "Today", icon: LayoutDashboard, end: true },
  { to: "/trackers", label: "Trackers", icon: ListChecks },
  { to: "/boss-fights", label: "Exams", icon: Swords },
  { to: "/trophy-room", label: "Trophies", icon: Trophy },
  { to: "/qualifying", label: "Weekly targets", icon: Flag },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];

const ROW =
  "flex min-h-11 items-center justify-between rounded-xl border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-400";
const ROW_OFF = "border-white/5 bg-white/[0.02] text-ink-500 hover:bg-white/[0.05]";

function Settings() {
  const ecoMode = useUiStore((s) => s.ecoMode);
  const toggleEcoMode = useUiStore((s) => s.toggleEcoMode);
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const demo = isDemoMode();

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Theme: ${theme}. Switch to ${theme === "dark" ? "light" : "dark"}`}
        className={clsx(ROW, ROW_OFF)}
      >
        <span className="flex items-center gap-2">
          {theme === "dark" ? (
            <Moon className="h-3.5 w-3.5" />
          ) : (
            <Sun className="h-3.5 w-3.5 text-amber-400" />
          )}
          Theme
        </span>
        <span className="font-tele text-[10px] tracking-wide">
          {theme === "dark" ? "DARK" : "LIGHT"}
        </span>
      </button>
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

function NavItems({ row }: { row?: boolean }) {
  return (
    <>
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            clsx(
              "flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-telemetry-400",
              row ? "whitespace-nowrap" : "active:scale-[0.97]",
              isActive
                ? "bg-telemetry-500/10 text-telemetry-300"
                : "text-ink-500 hover:bg-white/5 hover:text-ink-100",
            )
          }
        >
          <Icon className="h-4.5 w-4.5" strokeWidth={2} />
          {label}
        </NavLink>
      ))}
    </>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2">
      <Gauge className="h-6 w-6 text-telemetry-400" strokeWidth={2.25} />
      <span className="font-tele text-sm font-semibold tracking-[0.2em] text-ink-100">
        LIFE H.U.D
      </span>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="glass-panel sticky top-4 hidden h-[calc(100dvh-2rem)] w-60 shrink-0 flex-col overflow-y-auto rounded-lg p-4 md:flex">
        <div className="mb-8 px-2 pt-2">
          <Brand />
        </div>
        <nav aria-label="Main" className="flex flex-1 flex-col gap-1">
          <NavItems />
        </nav>
        <div className="mt-4">
          <Settings />
        </div>
      </aside>

      <div className="flex flex-col gap-2 md:hidden">
        <div className="glass-panel flex items-center justify-between rounded-lg px-4 py-2">
          <Brand />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-settings"
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-xs font-medium text-ink-300 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-telemetry-400"
          >
            <SlidersHorizontal className="h-4 w-4" /> Settings
          </button>
        </div>
        {open && (
          <div id="mobile-settings" className="glass-panel rounded-lg p-3">
            <Settings />
          </div>
        )}
        <nav
          aria-label="Main"
          className="glass-panel scroll-fade flex gap-1 overflow-x-auto rounded-lg p-1.5"
        >
          <NavItems row />
        </nav>
      </div>
    </>
  );
}
