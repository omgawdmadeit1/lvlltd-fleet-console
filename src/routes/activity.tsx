import { createFileRoute } from "@tanstack/react-router";
import { LiveFeed } from "@/components/lvl/live-feed";
import { StatsStrip } from "@/components/lvl/stats-strip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LIVE_PROOF } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc, shortHash, timeAgo } from "@/lib/utils";

export const Route = createFileRoute("/activity")({
  component: ActivityPage,
});

function ActivityPage() {
  const ledger = useLvlStore((s) => s.ledger);
  const owned = useLvlStore((s) => s.owned);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Activity</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Session commerce activity plus the small, honest live proof set from
          production.
        </p>
      </div>

      <StatsStrip />

      <div className="grid gap-4 lg:grid-cols-2">
        <LiveFeed limit={16} />
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your unlocks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {owned.length === 0 && (
              <p className="text-sm text-fg-muted">No unlocks yet this session.</p>
            )}
            {owned.map((o) => (
              <div
                key={o.skillId}
                className="rounded-lg border border-border bg-bg p-3 text-sm"
              >
                <div className="font-medium">{o.skillId}</div>
                <div className="text-xs text-fg-muted">
                  {o.method} · {shortHash(o.txHash)} · spent{" "}
                  {formatUsdc(o.totalSpent)} · {timeAgo(o.unlockedAt)}
                </div>
              </div>
            ))}
            <div className="pt-2 text-[11px] text-fg-subtle">
              Live production: {LIVE_PROOF.unlockCount} confirmed ·{" "}
              {formatUsdc(LIVE_PROOF.volumeUsdc)}
            </div>
            <div className="text-[11px] text-fg-subtle">
              Ledger rows this session: {ledger.length}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
