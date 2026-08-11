import { useMemo } from "react";
import { LIVE_PROOF } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export function StatsStrip() {
  const ledger = useLvlStore((s) => s.ledger);
  const skills = useLvlStore((s) => s.skills);
  const owned = useLvlStore((s) => s.owned);

  const stats = useMemo(() => {
    const volume = ledger.reduce((a, e) => a + e.amountUsd, 0);
    const meters = ledger.filter((e) => e.type === "meter").length;
    const unlocks = ledger.filter(
      (e) => e.type === "unlock" || e.type === "fiat_bridge",
    ).length;
    return {
      volume,
      meters,
      unlocks,
      skills: skills.length,
      owned: owned.length,
    };
  }, [ledger, skills, owned]);

  const items = [
    { label: "Catalog", value: String(stats.skills) },
    { label: "Live unlocks", value: String(LIVE_PROOF.unlockCount) },
    { label: "Live volume", value: formatUsdc(LIVE_PROOF.volumeUsdc) },
    { label: "Session unlocks", value: String(stats.unlocks) },
    { label: "Meter runs", value: String(stats.meters) },
    { label: "Feed volume", value: formatUsdc(stats.volume) },
    { label: "Your unlocks", value: String(stats.owned) },
    { label: "Ledger events", value: String(ledger.length) },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
      {items.map((item) => (
        <Card key={item.label} className="border-border/80">
          <CardContent className="p-3">
            <div className="text-[11px] uppercase tracking-wide text-fg-subtle">
              {item.label}
            </div>
            <div className="mt-1 text-lg font-semibold tabular tracking-tight">
              {item.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
