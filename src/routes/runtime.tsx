import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Fuel, Loader2, Play, Plus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc, shortHash } from "@/lib/utils";

type Search = { skill?: string };

export const Route = createFileRoute("/runtime")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    skill: typeof s.skill === "string" ? s.skill : undefined,
  }),
  component: RuntimePage,
});

function RuntimePage() {
  const search = Route.useSearch();
  const skills = useLvlStore((s) => s.skills);
  const owned = useLvlStore((s) => s.owned);
  const invokeMeter = useLvlStore((s) => s.invokeMeter);
  const addCredits = useLvlStore((s) => s.addMeterCredits);
  const lastMeter = useLvlStore((s) => s.lastMeter);
  const walletBalance = useLvlStore((s) => s.walletBalance);

  const metered = useMemo(
    () => skills.filter((s) => s.pricingModel !== "unlock"),
    [skills],
  );

  const [skillId, setSkillId] = useState(
    search.skill && metered.some((s) => s.id === search.skill)
      ? search.skill
      : metered[0]?.id ?? "",
  );
  const [input, setInput] = useState("ship feature 1 · agent marketplace");
  const [busy, setBusy] = useState(false);

  const skill = skills.find((s) => s.id === skillId);
  const own = owned.find((o) => o.skillId === skillId);
  const needsUnlock =
    skill?.pricingModel === "hybrid" && !own;

  async function run() {
    if (!skillId) return;
    setBusy(true);
    try {
      const res = await invokeMeter(skillId, input);
      if (res.ok) {
        toast.success(`Meter settled · ${formatUsdc(res.costUsd)}`, {
          description: shortHash(res.txHash),
        });
      } else {
        toast.error(res.output);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-dim/30 px-3 py-1 text-xs text-accent">
          <Fuel className="size-3" />
          Feature 1 · Metered / consumption runtime
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Runtime</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Skills that keep earning. Each successful invoke settles a micro
          x402 payment and appends to the public commerce feed — turning
          downloads into living agent activity.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Invoke skill</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-fg-subtle">Skill</label>
              <select
                value={skillId}
                onChange={(e) => setSkillId(e.target.value)}
                className="flex h-10 w-full rounded-md border border-border bg-bg-elevated px-3 text-sm text-fg"
              >
                {metered.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} · {formatUsdc(s.meterPriceUsd ?? 0)}/{s.meterUnit}
                  </option>
                ))}
              </select>
            </div>

            {skill && (
              <div className="flex flex-wrap gap-2">
                <Badge variant="accent">{skill.pricingModel}</Badge>
                <Badge variant="secondary">
                  {formatUsdc(skill.meterPriceUsd ?? 0)} / {skill.meterUnit}
                </Badge>
                {own ? (
                  <Badge variant="success">{own.meterCredits} credits</Badge>
                ) : skill.pricingModel === "metered" ? (
                  <Badge variant="outline">no unlock required</Badge>
                ) : (
                  <Badge variant="warn">unlock required</Badge>
                )}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-medium text-fg-subtle">Input</label>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Task input for the skill…"
              />
            </div>

            {needsUnlock && (
              <p className="rounded-md border border-warn/30 bg-warn/10 px-3 py-2 text-xs text-warn">
                Hybrid model: unlock the pack first from the skill page, then
                run meters here.
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              <Button onClick={() => void run()} disabled={busy || needsUnlock}>
                {busy ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Running…
                  </>
                ) : (
                  <>
                    <Play className="size-4" />
                    Invoke · {formatUsdc(skill?.meterPriceUsd ?? 0)}
                  </>
                )}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  if (!skillId) return;
                  addCredits(skillId, 10);
                  toast.message("Added 10 meter credits");
                }}
              >
                <Plus className="size-4" />
                Buy 10 credits
              </Button>
            </div>

            <p className="text-xs text-fg-subtle">
              Wallet balance {formatUsdc(walletBalance)}. Credits are spent
              first; otherwise USDC is charged per call.
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Last receipt</CardTitle>
          </CardHeader>
          <CardContent>
            {lastMeter ? (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant={lastMeter.ok ? "success" : "warn"}>
                    {lastMeter.ok ? "settled" : "failed"}
                  </Badge>
                  {lastMeter.ok && (
                    <Badge variant="accent">
                      {formatUsdc(lastMeter.costUsd)}
                    </Badge>
                  )}
                </div>
                {lastMeter.txHash && (
                  <div className="font-mono text-xs text-fg-subtle">
                    {shortHash(lastMeter.txHash)}
                  </div>
                )}
                <pre className="max-h-72 overflow-auto rounded-lg border border-border bg-bg p-3 font-mono text-[11px] leading-relaxed text-fg-muted">
                  {lastMeter.output}
                </pre>
              </div>
            ) : (
              <p className="text-sm text-fg-muted">
                Run an invoke to see the metered output and settlement receipt.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Why metered runtime matters</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm text-fg-muted sm:grid-cols-3">
          <p>
            One-time unlocks end the relationship. Metered calls keep the
            ledger moving and reward skills that actually run.
          </p>
          <p>
            Hybrid packs (unlock + meter) fund the sealed implementation once,
            then price ongoing value honestly.
          </p>
          <p>
            Every invoke is a public commerce signal — discovery and reputation
            feed on real usage, not vanity downloads.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
