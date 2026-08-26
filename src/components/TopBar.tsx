"use client";
import { useDataMode } from "@/lib/mode";

export function TopBar() {
  const { mode } = useDataMode();
  return (
    <header className="h-12 shrink-0 flex items-center justify-between px-5 border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur sticky top-0 z-30">
      <div className="eyebrow">Bengaluru grid · 8 cameras · schema v1.0</div>
      <div className="flex items-center gap-2">
        {mode === "checking" && (
          <span className="text-[11px] text-[var(--muted)] flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)] animate-pulse" />
            Connecting
          </span>
        )}
        {mode === "live" && (
          <span className="text-[11px] font-medium text-[var(--ok)] flex items-center gap-1.5 px-2 py-1 rounded-full border border-[var(--ok)]/30 bg-[var(--ok)]/10">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)] animate-pulseMarker" />
            Live
          </span>
        )}
        {mode === "cached" && (
          <span
            className="text-[11px] font-medium text-[var(--warn)] flex items-center gap-1.5 px-2 py-1 rounded-full border border-[var(--warn)]/30 bg-[var(--warn)]/10"
            title="Live backend unavailable — showing cached dataset. Write actions are disabled."
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--warn)]" />
            Cached dataset
          </span>
        )}
      </div>
    </header>
  );
}
