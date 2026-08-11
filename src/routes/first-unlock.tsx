import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CANARY_SKILL_ID, LIVE_PROOF } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc, shortHash } from "@/lib/utils";

export const Route = createFileRoute("/first-unlock")({
  component: FirstUnlockPage,
});

function FirstUnlockPage() {
  const skill = useLvlStore((s) => s.getSkill(CANARY_SKILL_ID));
  const owned = useLvlStore((s) => s.isOwned(CANARY_SKILL_ID));
  const startCheckout = useLvlStore((s) => s.startCheckout);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-dim/30 px-3 py-1 text-xs text-accent">
          <Sparkles className="size-3" />
          Canary · $0.05 first unlock
        </div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Prove the rails with a nickel
        </h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Cheapest live ESP path. Free evaluate → settle $0.05 USDC on Base →
          public prove. No inflated GMV — the live ledger shows{" "}
          {LIVE_PROOF.unlockCount} confirmed unlocks and{" "}
          {formatUsdc(LIVE_PROOF.volumeUsdc)} volume.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2">
              {skill?.name ?? "Agent x402 First Buy"}
              <Badge variant="accent">canary</Badge>
              {owned && <Badge variant="success">owned</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-fg-muted">{skill?.outline}</p>
            <pre className="overflow-x-auto rounded-lg border border-border bg-bg p-3 font-mono text-xs text-fg-muted">
              {skill?.sample}
            </pre>
            <div className="flex flex-wrap gap-2">
              <Button
                disabled={owned}
                onClick={() => startCheckout(CANARY_SKILL_ID, "x402")}
              >
                <Wallet className="size-4" />
                {owned ? "Already unlocked" : "Settle $0.05 x402"}
              </Button>
              <Button
                variant="secondary"
                disabled={owned}
                onClick={() => startCheckout(CANARY_SKILL_ID, "fiat")}
              >
                Fiat bridge $0.05
              </Button>
              <Button variant="outline" asChild>
                <Link to="/esp" search={{ skill: CANARY_SKILL_ID } as never}>
                  Walk full ESP <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Live canary proof</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {LIVE_PROOF.recent.map((r) => (
              <div
                key={r.txHash}
                className="rounded-lg border border-border bg-bg p-3"
              >
                <div className="font-medium">{r.skillName}</div>
                <div className="mt-1 text-xs text-fg-muted">
                  {formatUsdc(r.priceUsd)} · {shortHash(r.txHash)}
                </div>
                <div className="text-[11px] text-fg-subtle">
                  {new Date(r.confirmedAt).toLocaleString()}
                </div>
              </div>
            ))}
            <p className="text-[11px] leading-relaxed text-fg-subtle">
              {LIVE_PROOF.honesty}. Demo unlocks stay local; live counts never
              invent volume.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
