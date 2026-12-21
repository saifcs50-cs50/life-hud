import { exitDemo } from "../lib/demo";

/** Shown on every page while sample data is loaded, so nobody mistakes it for their own numbers. */
export function DemoBanner() {
  return (
    <div
      role="status"
      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-300"
    >
      <span>
        <strong className="font-semibold">Demo data.</strong> These numbers are
        made up and stored apart from anything you log.
      </span>
      <button
        type="button"
        onClick={exitDemo}
        className="min-h-9 rounded-lg border border-amber-400/40 px-3 text-xs font-semibold transition-colors hover:bg-amber-500/20 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      >
        Exit demo
      </button>
    </div>
  );
}
