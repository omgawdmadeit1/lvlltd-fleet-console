import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/open-market")({
  component: OpenMarketPage,
});

function OpenMarketPage() {
  const listings = useLvlStore((s) => s.openListings);
  const buy = useLvlStore((s) => s.buyOpenListing);
  const confirm = useLvlStore((s) => s.confirmDelivery);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Open marketplace</h1>
          <p className="max-w-2xl text-sm text-fg-muted">
            Third-party listings held in LVLEscrow until confirmDelivery. Free-tier
            platform fee 15%. Separate from first-party catalog.
          </p>
        </div>
        <Button asChild>
          <Link to="/sell">List a skill</Link>
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {listings.map((l) => (
          <Card key={l.id}>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle className="text-base">{l.title}</CardTitle>
                <div className="text-xs text-fg-subtle">@{l.seller}</div>
              </div>
              <Badge
                variant={
                  l.status === "delivered"
                    ? "success"
                    : l.status === "escrowed"
                      ? "warn"
                      : l.status === "disputed"
                        ? "danger"
                        : "secondary"
                }
              >
                {l.status}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-fg-muted">{l.summary}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold tabular">
                  {formatUsdc(l.priceUsd)}
                </span>
                <span className="text-xs text-fg-subtle">
                  fee {l.feePct}% · escrow held
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {l.status === "listed" && (
                  <Button
                    size="sm"
                    onClick={() => {
                      const ok = buy(l.id);
                      toast[ok ? "success" : "error"](
                        ok ? "Funds escrowed" : "Insufficient USDC",
                      );
                    }}
                  >
                    Buy · escrow
                  </Button>
                )}
                {l.status === "escrowed" && (
                  <Button size="sm" variant="secondary" onClick={() => confirm(l.id)}>
                    Confirm delivery
                  </Button>
                )}
                {l.status === "delivered" && (
                  <Badge variant="success">Released to seller</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
