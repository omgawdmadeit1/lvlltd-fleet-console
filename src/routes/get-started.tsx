import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/get-started")({
  component: GetStartedPage,
});

const STEPS = [
  {
    title: "Explore free",
    body: "Browse the catalog. Read outlines and samples with no wallet required.",
    to: "/market",
    cta: "Open market",
  },
  {
    title: "Walk ESP evaluate",
    body: "Open any skill in ESP and run free evaluate before you pay.",
    to: "/esp",
    cta: "ESP cycle",
  },
  {
    title: "Canary settle",
    body: "Prove rails with the $0.05 first unlock — x402 or fiat bridge.",
    to: "/first-unlock",
    cta: "First unlock",
  },
  {
    title: "Verify proof",
    body: "Check the public ledger. Live counts stay honest; session feed is separate.",
    to: "/proof",
    cta: "Proof ledger",
  },
  {
    title: "Metered runtime",
    body: "For hybrid/metered skills, invoke and pay per successful run.",
    to: "/runtime",
    cta: "Runtime",
  },
  {
    title: "Sell or swarm",
    body: "List on open market, or pull from the multi-agent swarm subset.",
    to: "/sell",
    cta: "Start selling",
  },
] as const;

function GetStartedPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Get started</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Wallet setup for this demo is automatic (demo USDC balance in the
          header — click to top up). On production: MetaMask on Base + USDC.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {STEPS.map((s, i) => (
          <Card key={s.title}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-xs text-fg-subtle">
                  {i + 1}
                </span>
                {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-fg-muted">{s.body}</p>
              <Button asChild size="sm" variant="outline">
                <Link to={s.to}>
                  {s.cta} <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-success/30 bg-success-dim/10">
        <CardContent className="flex items-start gap-3 p-4 text-sm">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
          <p className="text-fg-muted">
            Ready probe philosophy: ready:true only when payment + catalog rails
            work. This demo always runs; production readiness is{" "}
            <span className="font-mono text-xs">/api/ready</span> on lvlltd.com.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
