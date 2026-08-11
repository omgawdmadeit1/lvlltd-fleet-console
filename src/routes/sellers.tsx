import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { BadgeCheck, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/sellers")({
  component: SellersPage,
});

function SellersPage() {
  const sellers = useLvlStore((s) => s.sellers);
  const skills = useLvlStore((s) => s.skills);
  const ledger = useLvlStore((s) => s.ledger);

  const ranked = useMemo(() => {
    return [...sellers]
      .map((seller) => {
        const liveVolume = ledger
          .filter((e) => e.sellerId === seller.id)
          .reduce((a, e) => a + e.amountUsd, 0);
        const liveSettles = ledger.filter((e) => e.sellerId === seller.id).length;
        const skillCount = skills.filter((s) => s.sellerId === seller.id).length;
        return {
          ...seller,
          liveVolume: seller.volumeUsd + liveVolume * 0.15,
          liveSettles: seller.settles + liveSettles,
          skillCount: Math.max(seller.skills, skillCount),
        };
      })
      .sort((a, b) => b.reputation - a.reputation || b.liveVolume - a.liveVolume);
  }, [sellers, skills, ledger]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs text-fg-muted">
          <Store className="size-3" />
          Feature 3 · Seller reputation
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Sellers</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Reputation is grounded in real settles and ledger activity — not
          self-reported stars. Verified creators ship deeper sealed packs.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {ranked.map((s, i) => (
          <Card key={s.id}>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-base">
                  <span className="text-fg-subtle">#{i + 1}</span>
                  {s.name}
                  {s.verified && (
                    <BadgeCheck className="size-4 text-accent" aria-label="Verified" />
                  )}
                </CardTitle>
                <div className="text-xs text-fg-subtle">@{s.handle}</div>
              </div>
              <Badge variant={s.verified ? "accent" : "secondary"}>
                {s.verified ? "verified" : "open"}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-fg-subtle">Reputation</span>
                  <span className="font-medium tabular">{s.reputation}/100</span>
                </div>
                <Progress value={s.reputation} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <Mini label="Settles" value={String(s.liveSettles)} />
                <Mini label="Volume" value={formatUsdc(s.liveVolume)} />
                <Mini label="Skills" value={String(s.skillCount)} />
              </div>
              <p className="text-[11px] leading-relaxed text-fg-subtle">
                Score blends confirmed unlocks, meter volume, dispute-free
                history, and QC depth. Soft-publish for verified creators is
                enabled above rep 85.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-bg p-2">
      <div className="text-[10px] uppercase tracking-wide text-fg-subtle">
        {label}
      </div>
      <div className="mt-0.5 text-sm font-semibold tabular">{value}</div>
    </div>
  );
}
