import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  Brain,
  Compass,
  FileText,
  Gauge,
  LayoutGrid,
  Music2,
  Package,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  Upload,
  Wallet,
  Zap,
} from "lucide-react";
import { cn, formatUsdc } from "@/lib/utils";
import { useLvlStore } from "@/lib/lvl/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PRIMARY = [
  { to: "/", label: "Pulse", icon: Activity },
  { to: "/market", label: "Market", icon: LayoutGrid },
  { to: "/esp", label: "ESP", icon: Sparkles },
  { to: "/runtime", label: "Runtime", icon: Zap },
  { to: "/proof", label: "Proof", icon: ShieldCheck },
  { to: "/music", label: "Music", icon: Music2 },
] as const;

const MORE = [
  { to: "/first-unlock", label: "First unlock", icon: Sparkles },
  { to: "/open-market", label: "Open market", icon: Store },
  { to: "/sell", label: "Sell / upload", icon: Upload },
  { to: "/swarm", label: "Swarm", icon: Compass },
  { to: "/fleet", label: "Fleet", icon: Compass },
  { to: "/intent", label: "Agent shop", icon: Compass },
  { to: "/judges", label: "Judges", icon: Scale },
  { to: "/leaderboard", label: "Signals", icon: Gauge },
  { to: "/sellers", label: "Sellers", icon: Store },
  { to: "/music-lab", label: "Music Lab", icon: Music2 },
  { to: "/brain", label: "Brain", icon: Brain },
  { to: "/goods", label: "Goods", icon: Package },
  { to: "/merch", label: "Merch", icon: Package },
  { to: "/activity", label: "Activity", icon: Activity },
  { to: "/docs", label: "Docs", icon: FileText },
  { to: "/about", label: "About", icon: FileText },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const walletBalance = useLvlStore((s) => s.walletBalance);
  const walletAddress = useLvlStore((s) => s.walletAddress);
  const owned = useLvlStore((s) => s.owned);
  const topUp = useLvlStore((s) => s.topUpWallet);

  return (
    <div className="min-h-dvh overflow-x-hidden bg-bg text-fg">
      <header className="sticky top-[var(--grok-banner-h,0px)] z-40 border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2 font-semibold tracking-tight"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border-strong bg-bg-elevated text-xs font-bold text-accent">
              LVL
            </span>
            <span className="hidden sm:inline">LVL LTD</span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {PRIMARY.map((item) => {
              const active =
                item.to === "/" ? path === "/" : path.startsWith(item.to);
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-bg-subtle text-fg"
                      : "text-fg-muted hover:bg-bg-subtle hover:text-fg",
                  )}
                >
                  <Icon className="size-3.5" />
                  {item.label}
                </Link>
              );
            })}
            <details className="relative">
              <summary
                className={cn(
                  "inline-flex h-9 list-none cursor-pointer items-center gap-1 rounded-md px-2.5 text-sm font-medium text-fg-muted hover:bg-bg-subtle hover:text-fg",
                  MORE.some((m) => path.startsWith(m.to)) &&
                    "bg-bg-subtle text-fg",
                )}
              >
                More
              </summary>
              <div className="absolute right-0 top-full z-50 mt-1 max-h-[70vh] w-56 overflow-y-auto rounded-lg border border-border bg-bg-elevated p-1 shadow-xl">
                {MORE.map((item) => {
                  const Icon = item.icon;
                  const active = path.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-2.5 py-2 text-sm",
                        active
                          ? "bg-bg-subtle text-fg"
                          : "text-fg-muted hover:bg-bg-subtle hover:text-fg",
                      )}
                    >
                      <Icon className="size-3.5 shrink-0" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </details>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Badge
              variant="secondary"
              className="hidden sm:inline-flex tabular"
            >
              {owned.length} unlocked
            </Badge>
            <button
              type="button"
              onClick={() => topUp(5)}
              className="flex max-w-[11rem] items-center gap-1.5 rounded-lg border border-border bg-bg-elevated px-2 py-1.5 text-xs transition-colors hover:border-border-strong sm:max-w-none sm:gap-2 sm:px-2.5"
              title="Top up demo wallet +$5"
            >
              <Wallet className="size-3.5 shrink-0 text-accent" />
              <span className="hidden font-mono text-fg-muted sm:inline">
                {walletAddress}
              </span>
              <span className="font-semibold tabular text-fg">
                {formatUsdc(walletBalance)}
              </span>
            </button>
          </div>
        </div>

        <nav className="flex max-w-full gap-1 overflow-x-auto border-t border-border px-2 py-1.5 lg:hidden">
          {[...PRIMARY, ...MORE.slice(0, 6)].map((item) => {
            const active =
              item.to === "/" ? path === "/" : path.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium",
                  active
                    ? "bg-bg-subtle text-fg"
                    : "text-fg-muted hover:text-fg",
                )}
              >
                <Icon className="size-3.5" />
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/docs"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-fg-muted"
          >
            All
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 pb-16">{children}</main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-fg-subtle">
            LVL LTD · x402 Base USDC · ESP Evaluate → Settle → Prove · free
            outlines · sealed packs · honest ledger
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/docs">Docs</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/proof">Proof</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/about">About</Link>
            </Button>
            <a
              href="https://lvlltd.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center rounded-md px-3 text-sm text-fg-muted hover:text-fg"
            >
              lvlltd.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
