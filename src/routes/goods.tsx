import { createFileRoute, Link } from "@tanstack/react-router";
import { Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GOODS } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/goods")({
  component: GoodsPage,
});

function GoodsPage() {
  const startCheckout = useLvlStore((s) => s.startCheckout);
  const isOwned = useLvlStore((s) => s.isOwned);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs text-fg-muted">
          <Package className="size-3" />
          Digital goods · flagship packs
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Goods</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Higher-ticket sealed packs and digital goods. Same x402 / fiat rails as
          skills — no subscriptions.
        </p>
      </div>

      <div className="grid gap-4">
        {GOODS.map((g) => {
          const owned = isOwned(g.id);
          return (
            <Card key={g.id}>
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle>{g.name}</CardTitle>
                  {owned && <Badge variant="success">owned</Badge>}
                </div>
                <div className="text-2xl font-semibold tabular">
                  {formatUsdc(g.priceUsd)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-fg-muted">{g.summary}</p>
                <ul className="grid gap-1.5 text-sm text-fg-muted sm:grid-cols-2">
                  {g.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-accent">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  <Button
                    disabled={owned}
                    onClick={() => startCheckout(g.id, "x402")}
                  >
                    {owned ? "Unlocked" : "Unlock with x402"}
                  </Button>
                  <Button
                    variant="secondary"
                    disabled={owned}
                    onClick={() => startCheckout(g.id, "fiat")}
                  >
                    Pay with card
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/skill/$id" params={{ id: g.id }}>
                      Skill detail
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
