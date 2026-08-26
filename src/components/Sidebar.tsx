"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTES = [
  { href: "/", label: "Command Centre", icon: "◈" },
  { href: "/trajectory", label: "Trajectory", icon: "⤳" },
  { href: "/review", label: "Review", icon: "◎" },
  { href: "/alerts", label: "Alerts", icon: "▲" },
  { href: "/analytics", label: "Analytics", icon: "▤" },
  { href: "/system", label: "System", icon: "◫" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="group fixed left-0 top-0 z-40 flex h-full w-16 hover:w-56 flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-[width] duration-200 ease-out overflow-hidden">
      <div className="flex h-16 items-center gap-3 px-4 border-b border-[var(--border)]">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-[3px] border-2 border-black bg-[var(--plate-white)] font-data font-bold text-[10px] text-black">
          IN
        </div>
        <div className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="font-display text-sm font-semibold leading-none text-[var(--text)]">
            SENTINEL-ANPR
          </div>
          <div className="text-[10px] text-[var(--muted)] mt-0.5">Command Centre</div>
        </div>
      </div>
      <div className="flex-1 py-3">
        {ROUTES.map((r) => {
          const active = pathname === r.href;
          return (
            <Link
              key={r.href}
              href={r.href}
              className={`relative flex items-center gap-3 px-4 py-3 mx-2 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-[var(--surface-2)] text-[var(--text)]"
                  : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-white/5"
              }`}
            >
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-full bg-[var(--signal)]" />
              )}
              <span className="w-6 shrink-0 text-center text-base">{r.icon}</span>
              <span className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {r.label}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="p-4 text-[10px] text-[var(--muted)] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border-t border-[var(--border)]">
        Schema v1.0 · Bengaluru grid
      </div>
    </nav>
  );
}
