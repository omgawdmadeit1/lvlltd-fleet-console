import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MERCH } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/merch")({
  component: MerchPage,
});

function MerchPage() {
  const purchased = useLvlStore((s) => s.purchasedMerch);
  const buy = useLvlStore((s) => s.buyMerch);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Merch</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Secondary market merch for humans. Demo checkout settles from your
          wallet balance (not a real shipping flow).
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {MERCH.map((m) => {
          const owned = purchased.includes(m.id);
          return (
            <Card key={m.id}>
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <CardTitle className="text-base">{m.name}</CardTitle>
                {owned ? (
                  <Badge variant="success">ordered</Badge>
                ) : (
                  <span className="font-semibold tabular">
                    {formatUsdc(m.priceUsd)}
                  </span>
                )}
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex h-28 items-center justify-center rounded-lg border border-dashed border-border bg-bg text-xs text-fg-subtle">
                  {m.name}
                </div>
                <p className="text-sm text-fg-muted">{m.summary}</p>
                <Button
                  size="sm"
                  disabled={owned}
                  onClick={() => {
                    const ok = buy(m.id, m.priceUsd);
                    toast[ok ? "success" : "error"](
                      ok ? "Merch order placed" : "Insufficient balance",
                    );
                  }}
                >
                  {owned ? "In cart history" : "Buy with USDC"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
