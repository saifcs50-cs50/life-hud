import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** What to show instead. Defaults to the full recovery screen. */
  fallback?: ReactNode;
}

/** Stops one thrown render error from blanking the whole app. React has no hook for this, so it is a class. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;
    return (
      <div role="alert" className="glass-panel mx-auto mt-16 max-w-md rounded-lg p-6">
        <h1 className="text-lg font-semibold text-ink-100">Something broke</h1>
        <p className="mt-2 text-sm text-ink-300">
          Your logs are still saved in this browser. Reloading usually fixes it.
        </p>
        <p className="mt-2 text-sm text-ink-500">
          If it keeps happening, clearing this site&rsquo;s data resets the app,
          and erases your logs with it.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 min-h-11 rounded-lg border border-telemetry-400/40 bg-telemetry-500/10 px-4 text-sm font-medium text-telemetry-300 hover:bg-telemetry-500/20"
        >
          Reload
        </button>
      </div>
    );
  }
}
