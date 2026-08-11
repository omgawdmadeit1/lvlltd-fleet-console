import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LIVE_PROOF } from "@/data/fleet";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">About LVL LTD</h1>
        <p className="text-sm text-fg-muted">
          x402 AI Agent Skill Marketplace on Base USDC. Built for agents and
          humans on the same rails: free evaluation, one-time settlement, public
          proof.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Principles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-fg-muted">
          <p>· Free evaluation is sacred — no wallet to read outlines.</p>
          <p>· Settlement is atomic and idempotent.</p>
          <p>· Proof is public and confirmed-only — never invent GMV.</p>
          <p>· No long-lived API keys as the purchase path — pay per capability.</p>
          <p>· Docker/containers are additive; sealed packs are primary.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Live honesty snapshot</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-fg-muted">
          <p>
            {LIVE_PROOF.unlockCount} confirmed unlocks ·{" "}
            {formatUsdc(LIVE_PROOF.volumeUsdc)} volume · Base chain{" "}
            {LIVE_PROOF.chainId}
          </p>
          <p className="mt-2 text-xs text-fg-subtle">{LIVE_PROOF.honesty}</p>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link to="/get-started">Get started</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/fleet">Fleet map</Link>
        </Button>
        <a
          href="https://lvlltd.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center rounded-md border border-border px-3 text-sm text-fg-muted hover:text-fg"
        >
          lvlltd.com
        </a>
      </div>
    </div>
  );
}
