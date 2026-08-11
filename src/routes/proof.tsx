import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ExternalLink, RefreshCw, ShieldCheck } from "lucide-react";
import { LiveFeed } from "@/components/lvl/live-feed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LIVE_PROOF } from "@/data/fleet";
import { fetchLiveProof, type LiveProofSummary } from "@/lib/lvl/live";
import { formatUsdc, shortHash } from "@/lib/utils";

export const Route = createFileRoute("/proof")({
  component: ProofPage,
});

function ProofPage() {
  const [live, setLive] = useState<LiveProofSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<"seed" | "apex">("seed");

  async function refresh() {
    setLoading(true);
    const data = await fetchLiveProof();
    if (data) {
      setLive(data);
      setSource("apex");
    }
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, []);

  const unlockCount = live?.unlock_count ?? LIVE_PROOF.unlockCount;
  const volume = live?.volume_usdc ?? LIVE_PROOF.volumeUsdc;
  const unique = live?.unique_skills ?? LIVE_PROOF.uniqueSkills;
  const recent =
    live?.recent?.map((r) => ({
      skillName: r.skill_id,
      priceUsd: r.price_usd,
      txHash: r.txHash,
      confirmedAt: r.confirmed_at,
    })) ?? LIVE_PROOF.recent;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success-dim/30 px-3 py-1 text-xs text-success">
            <ShieldCheck className="size-3" />
            Status · Evidence · Proof ledger
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Public proof</h1>
          <p className="max-w-2xl text-sm text-fg-muted">
            Confirmed unlocks only from apex. Session feed below is demo activity
            — never mixed into live GMV.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void refresh()} disabled={loading}>
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh apex
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge variant={source === "apex" ? "success" : "secondary"}>
          source · {source === "apex" ? "lvlltd.com/api/proof" : "seed fallback"}
        </Badge>
        {live?.updated_at && (
          <Badge variant="outline">
            updated {new Date(live.updated_at).toLocaleString()}
          </Badge>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Confirmed unlocks" value={String(unlockCount)} />
        <Stat label="Volume USDC" value={formatUsdc(volume)} />
        <Stat label="Unique skills" value={String(unique)} />
        <Stat label="Network" value={`Base · ${LIVE_PROOF.chainId}`} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Live confirmed unlocks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recent.map((r) => (
            <div
              key={r.txHash}
              className="flex flex-col gap-2 rounded-lg border border-border bg-bg p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="font-medium">{r.skillName}</div>
                <div className="text-xs text-fg-muted">
                  {formatUsdc(r.priceUsd)} ·{" "}
                  {new Date(r.confirmedAt).toLocaleString()}
                </div>
                <div className="mt-1 font-mono text-[11px] text-fg-subtle">
                  {r.txHash}
                </div>
              </div>
              <a
                href={`https://basescan.org/tx/${r.txHash}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
              >
                BaseScan <ExternalLink className="size-3.5" />
              </a>
            </div>
          ))}
          <p className="text-[11px] text-fg-subtle">{LIVE_PROOF.honesty}</p>
          <a
            href="https://lvlltd.com/api/proof"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs text-accent hover:underline"
          >
            Open canonical /api/proof <ExternalLink className="size-3" />
          </a>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Payment rails</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 font-mono text-xs text-fg-muted">
            <Row k="protocol" v="x402" />
            <Row k="asset" v={LIVE_PROOF.asset} />
            <Row k="contract" v={shortHash(LIVE_PROOF.assetContract)} />
            <Row k="pay_to" v={shortHash(LIVE_PROOF.payTo)} />
            <Row k="escrow" v={shortHash(LIVE_PROOF.escrowContract)} />
            <Badge variant="success" className="mt-2">
              loop_status · verified_live
            </Badge>
          </CardContent>
        </Card>
        <LiveFeed limit={12} title="Session demo feed (not GMV)" />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-[11px] uppercase tracking-wide text-fg-subtle">
          {label}
        </div>
        <div className="mt-1 text-xl font-semibold tabular">{value}</div>
      </CardContent>
    </Card>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-2 border-b border-border/60 py-1">
      <span className="text-fg-subtle">{k}</span>
      <span className="text-fg">{v}</span>
    </div>
  );
}
