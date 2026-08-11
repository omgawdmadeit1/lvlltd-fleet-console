import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Circle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CANARY_SKILL_ID, LIVE_PROOF } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { cn, formatUsdc, shortHash } from "@/lib/utils";

type Search = { skill?: string };

export const Route = createFileRoute("/esp")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    skill: typeof s.skill === "string" ? s.skill : undefined,
  }),
  component: EspPage,
});

type Phase = "evaluate" | "settle" | "prove";

function EspPage() {
  const search = Route.useSearch();
  const skills = useLvlStore((s) => s.skills);
  const owned = useLvlStore((s) => s.owned);
  const startCheckout = useLvlStore((s) => s.startCheckout);
  const ledger = useLvlStore((s) => s.ledger);

  const [skillId, setSkillId] = useState(
    search.skill && skills.some((s) => s.id === search.skill)
      ? search.skill
      : CANARY_SKILL_ID,
  );
  const [phase, setPhase] = useState<Phase>("evaluate");
  const [evaluated, setEvaluated] = useState(false);

  const skill = skills.find((s) => s.id === skillId);
  const isOwned = owned.some((o) => o.skillId === skillId);
  const localProof = ledger.filter((e) => e.skillId === skillId);
  const liveMatch = LIVE_PROOF.recent.filter((r) => r.skillId === skillId);

  const phases = useMemo(
    () =>
      [
        {
          id: "evaluate" as const,
          title: "Evaluate",
          cost: "free",
          desc: "Outline + sample + 402 challenge shape. No payment.",
        },
        {
          id: "settle" as const,
          title: "Settle",
          cost: skill ? formatUsdc(skill.priceUsd || 0.05) : "—",
          desc: "Atomic x402 or fiat bridge. Sealed pack after confirm.",
        },
        {
          id: "prove" as const,
          title: "Prove",
          cost: "free",
          desc: "Public ledger is the only success signal.",
        },
      ] as const,
    [skill],
  );

  function runEvaluate() {
    setEvaluated(true);
    setPhase("evaluate");
    toast.success("Free evaluation complete", {
      description: "Outline + sample loaded. No payment charged.",
    });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-dim/30 px-3 py-1 text-xs text-accent">
          <Sparkles className="size-3" />
          ESP · Evaluate → Settle → Prove
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">ESP protocol</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Free evaluation is sacred. Settlement is atomic and one-time. Proof is
          public and never invented. Walk the full cycle on any catalog skill.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1.5">
          <label className="text-xs font-medium text-fg-subtle">Skill</label>
          <select
            value={skillId}
            onChange={(e) => {
              setSkillId(e.target.value);
              setEvaluated(false);
              setPhase("evaluate");
            }}
            className="flex h-10 w-full rounded-md border border-border bg-bg-elevated px-3 text-sm"
          >
            {skills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} · {formatUsdc(s.priceUsd || s.meterPriceUsd || 0)}
              </option>
            ))}
          </select>
        </div>
        <Button onClick={runEvaluate}>Run free evaluate</Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {phases.map((p, i) => {
          const done =
            (p.id === "evaluate" && evaluated) ||
            (p.id === "settle" && isOwned) ||
            (p.id === "prove" && (isOwned || liveMatch.length > 0));
          const active = phase === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setPhase(p.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                active
                  ? "border-accent/50 bg-accent-dim/20"
                  : "border-border bg-bg-elevated hover:border-border-strong",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-fg-subtle">Phase {i + 1}</span>
                {done ? (
                  <Check className="size-4 text-success" />
                ) : (
                  <Circle className="size-4 text-fg-subtle" />
                )}
              </div>
              <div className="mt-1 font-semibold">{p.title}</div>
              <Badge variant="outline" className="mt-1">
                {p.cost}
              </Badge>
              <p className="mt-2 text-xs text-fg-muted">{p.desc}</p>
            </button>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="capitalize">{phase}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {phase === "evaluate" && skill && (
            <>
              <p className="text-sm leading-relaxed text-fg-muted">
                {skill.outline}
              </p>
              <pre className="overflow-x-auto rounded-lg border border-border bg-bg p-3 font-mono text-xs text-fg-muted">
                {skill.sample}
              </pre>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
              <Button
                onClick={() => {
                  runEvaluate();
                  setPhase("settle");
                }}
              >
                Continue to settle
              </Button>
            </>
          )}

          {phase === "settle" && skill && (
            <div className="space-y-3">
              {!evaluated && (
                <p className="text-sm text-warn">
                  Evaluate first — free outlines are required before settle in
                  the ESP philosophy.
                </p>
              )}
              <p className="text-sm text-fg-muted">
                Price{" "}
                <span className="font-semibold text-fg">
                  {formatUsdc(skill.priceUsd || 0.05)}
                </span>{" "}
                USDC on Base (chain {LIVE_PROOF.chainId}). Pay-to{" "}
                <span className="font-mono text-xs">
                  {LIVE_PROOF.payTo.slice(0, 10)}…
                </span>
              </p>
              {isOwned ? (
                <Badge variant="success">Already settled · pack unlocked</Badge>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <Button
                    disabled={!evaluated}
                    onClick={() => {
                      startCheckout(skill.id, "x402");
                      setPhase("prove");
                    }}
                  >
                    Settle x402
                  </Button>
                  <Button
                    variant="secondary"
                    disabled={!evaluated}
                    onClick={() => {
                      startCheckout(skill.id, "fiat");
                      setPhase("prove");
                    }}
                  >
                    Fiat bridge
                  </Button>
                </div>
              )}
            </div>
          )}

          {phase === "prove" && (
            <div className="space-y-3">
              <p className="text-sm text-fg-muted">
                Success claims require a matching ledger row. Empty = no data
                yet — never a fabricated score.
              </p>
              {liveMatch.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-medium uppercase tracking-wide text-accent">
                    Live confirmed (lvlltd.com)
                  </div>
                  {liveMatch.map((r) => (
                    <div
                      key={r.txHash}
                      className="rounded-lg border border-success/30 bg-success-dim/20 p-3 font-mono text-xs"
                    >
                      {formatUsdc(r.priceUsd)} · {shortHash(r.txHash)}
                    </div>
                  ))}
                </div>
              )}
              {localProof.length > 0 ? (
                <div className="space-y-2">
                  <div className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
                    Session ledger
                  </div>
                  {localProof.slice(0, 5).map((e) => (
                    <div
                      key={e.id}
                      className="rounded-lg border border-border bg-bg p-3 text-xs"
                    >
                      {e.type} · {formatUsdc(e.amountUsd)} ·{" "}
                      {shortHash(e.txHash)}
                    </div>
                  ))}
                </div>
              ) : (
                !liveMatch.length && (
                  <p className="text-sm text-fg-subtle">
                    No proof rows yet for this skill. Settle first, then recheck.
                  </p>
                )
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
