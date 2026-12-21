import { Flag } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { enterDemo } from "../lib/demo";
import { useUiStore } from "../store/uiStore";

/** First-run card: says what the app is in two lines and offers sample data so nothing opens at zero. */
export function IntroCard() {
  const dismiss = useUiStore((s) => s.setIntroDismissed);

  return (
    <GlassCard className="p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p className="font-tele mb-2 flex items-center gap-2 text-[11px] tracking-[0.2em] text-telemetry-400 uppercase">
            <Flag className="h-3.5 w-3.5" aria-hidden /> How it works
          </p>
          <h2 className="mb-2 text-xl font-semibold text-ink-100">
            Every day is a race against your past self.
          </h2>
          <p className="text-sm leading-relaxed text-ink-300">
            Log your hours and daily must-dos. The bars show today against your
            best day this week and a rival set 7.5% above your weekly average.
            Everything is saved in this browser only.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:items-stretch">
          <button
            type="button"
            onClick={enterDemo}
            className="min-h-11 rounded-xl bg-telemetry-500 px-5 text-sm font-semibold text-[#05070a] transition-[filter,transform] hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-300"
          >
            Try with demo data
          </button>
          <button
            type="button"
            onClick={() => dismiss(true)}
            className="min-h-11 rounded-xl border border-white/10 px-5 text-sm font-medium text-ink-300 transition-colors hover:bg-white/5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-300"
          >
            Start with my own
          </button>
        </div>
      </div>
    </GlassCard>
  );
}
