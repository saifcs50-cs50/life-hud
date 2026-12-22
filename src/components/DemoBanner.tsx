import { exitDemo } from "../lib/demo";

/** Shown on every page while sample data is loaded, so nobody mistakes it for their own numbers. */
export function DemoBanner() {
  return (
    <div role="status" className="on-poster bg-poster text-carbon-950">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2 text-sm">
        <span>
          <strong className="font-extrabold">Demo data.</strong> Made-up numbers, kept apart from yours.
        </span>
        <button
          type="button"
          onClick={exitDemo}
          className="min-h-9 border-2 border-carbon-950 px-3 text-xs font-extrabold hover:bg-carbon-950 hover:text-poster"
        >
          Exit demo
        </button>
      </div>
    </div>
  );
}
