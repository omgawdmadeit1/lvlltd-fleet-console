import { Activity, CreditCard, Fuel, Unlock } from "lucide-react";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc, shortHash, timeAgo } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const typeIcon = {
  unlock: Unlock,
  meter: Fuel,
  fiat_bridge: CreditCard,
  recover: Activity,
} as const;

const typeLabel = {
  unlock: "Unlock",
  meter: "Meter",
  fiat_bridge: "Fiat bridge",
  recover: "Recover",
} as const;

export function LiveFeed({ limit = 12 }: { limit?: number }) {
  const ledger = useLvlStore((s) => s.ledger);
  const livePulse = useLvlStore((s) => s.livePulse);
  const togglePulse = useLvlStore((s) => s.togglePulse);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2">
            <span
              className={cn(
                "inline-block size-2 rounded-full",
                livePulse ? "bg-success animate-pulse" : "bg-fg-subtle",
              )}
            />
            Live commerce feed
          </CardTitle>
          <p className="mt-1 text-xs text-fg-muted">
            Public proof ledger · never invented volume
          </p>
        </div>
        <button
          type="button"
          onClick={togglePulse}
          className="rounded-md border border-border px-2.5 py-1 text-xs text-fg-muted hover:bg-bg-subtle hover:text-fg"
        >
          {livePulse ? "Pause pulse" : "Resume pulse"}
        </button>
      </CardHeader>
      <CardContent className="space-y-2">
        {ledger.slice(0, limit).map((e) => {
          const Icon = typeIcon[e.type];
          return (
            <div
              key={e.id}
              className="flex items-start gap-3 rounded-lg border border-border/70 bg-bg-elevated/60 px-3 py-2.5"
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-bg-subtle">
                <Icon className="size-3.5 text-fg-muted" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate text-sm font-medium">{e.skillName}</span>
                  <Badge
                    variant={
                      e.type === "meter"
                        ? "accent"
                        : e.type === "fiat_bridge"
                          ? "warn"
                          : "success"
                    }
                  >
                    {typeLabel[e.type]}
                  </Badge>
                </div>
                <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px] text-fg-subtle">
                  <span>{shortHash(e.txHash)}</span>
                  <span>{e.wallet}</span>
                  <span>{timeAgo(e.ts)}</span>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-sm font-semibold tabular text-fg">
                  {formatUsdc(e.amountUsd)}
                </div>
                <div className="text-[11px] uppercase tracking-wide text-fg-subtle">
                  {e.method}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
