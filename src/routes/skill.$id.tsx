import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CreditCard,
  Fuel,
  Package,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LIVE_PROOF } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc, shortHash } from "@/lib/utils";

export const Route = createFileRoute("/skill/$id")({
  component: SkillDetailPage,
});

function SkillDetailPage() {
  const { id } = Route.useParams();
  const skill = useLvlStore((s) => s.getSkill(id));
  const owned = useLvlStore((s) => s.getOwned(id));
  const isOwned = !!owned;
  const startCheckout = useLvlStore((s) => s.startCheckout);
  const sellers = useLvlStore((s) => s.sellers);
  const seller = sellers.find((x) => x.id === skill?.sellerId);
  const live = LIVE_PROOF.recent.filter((r) => r.skillId === id);

  if (!skill) {
    return (
      <div className="space-y-3 py-16 text-center">
        <p className="text-fg-muted">Skill not found.</p>
        <Button asChild variant="secondary">
          <Link to="/market">Back to market</Link>
        </Button>
      </div>
    );
  }

  const priceLabel =
    skill.pricingModel === "metered"
      ? `${formatUsdc(skill.meterPriceUsd ?? 0)} / ${skill.meterUnit}`
      : formatUsdc(skill.priceUsd);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="secondary">{skill.category}</Badge>
            <Badge
              variant={
                skill.pricingModel === "metered"
                  ? "accent"
                  : skill.pricingModel === "hybrid"
                    ? "warn"
                    : "outline"
              }
            >
              {skill.pricingModel}
            </Badge>
            <Badge variant="outline">depth · {skill.depth}</Badge>
            {isOwned && <Badge variant="success">owned</Badge>}
            {live.length > 0 && <Badge variant="success">has live sales</Badge>}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {skill.name}
          </h1>
          <p className="max-w-2xl text-fg-muted">{skill.summary}</p>
          <p className="text-xs text-fg-subtle">
            Seller · {skill.sellerName}
            {seller?.verified ? " · verified" : ""} · rep {skill.reputation}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-bg-elevated p-4 text-right">
          <div className="text-xs uppercase tracking-wide text-fg-subtle">Price</div>
          <div className="text-2xl font-semibold tabular">{priceLabel}</div>
          {skill.pricingModel === "hybrid" && (
            <div className="text-xs text-fg-muted">
              unlock + {formatUsdc(skill.meterPriceUsd ?? 0)}/{skill.meterUnit}
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Free evaluation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="mb-1 text-xs font-medium uppercase tracking-wide text-fg-subtle">
                Outline
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{skill.outline}</p>
            </div>
            <Separator />
            <div>
              <div className="mb-1 text-xs font-medium uppercase tracking-wide text-fg-subtle">
                Sample
              </div>
              <pre className="overflow-x-auto rounded-lg border border-border bg-bg p-3 font-mono text-xs text-fg-muted">
                {skill.sample}
              </pre>
            </div>
            <div className="flex flex-wrap gap-2">
              {skill.tags.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
            <Button asChild variant="outline">
              <Link to="/esp" search={{ skill: skill.id } as never}>
                <Sparkles className="size-4" />
                Walk ESP cycle
              </Link>
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Unlock paths</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {skill.pricingModel === "metered" ? (
                <p className="text-sm text-fg-muted">
                  Pure metered skill — no pack unlock required. Pay per{" "}
                  {skill.meterUnit} from Runtime, or pre-buy credits.
                </p>
              ) : (
                <>
                  <Button
                    className="w-full"
                    disabled={isOwned && skill.pricingModel === "unlock"}
                    onClick={() => startCheckout(skill.id, "x402")}
                  >
                    <Wallet className="size-4" />
                    {isOwned ? "Re-settle x402" : "Pay with x402 USDC"}
                  </Button>
                  <Button
                    className="w-full"
                    variant="secondary"
                    disabled={isOwned && skill.pricingModel === "unlock"}
                    onClick={() => startCheckout(skill.id, "fiat")}
                  >
                    <CreditCard className="size-4" />
                    {isOwned ? "Fiat re-bridge" : "Pay with card (fiat)"}
                  </Button>
                  <p className="text-[11px] leading-relaxed text-fg-subtle">
                    Human fiat on-ramp settles into the same public proof ledger.
                    Agents keep pure HTTP 402.
                  </p>
                </>
              )}

              {(skill.pricingModel === "metered" ||
                skill.pricingModel === "hybrid") && (
                <Button className="w-full" variant="outline" asChild>
                  <Link to="/runtime" search={{ skill: skill.id } as { skill: string }}>
                    <Fuel className="size-4" />
                    Open metered runtime
                  </Link>
                </Button>
              )}

              {owned && (
                <div className="rounded-lg border border-success/30 bg-success-dim/30 p-3 text-xs">
                  <div className="flex items-center gap-1.5 font-medium text-success">
                    <ShieldCheck className="size-3.5" /> Unlocked
                  </div>
                  <div className="mt-1 space-y-0.5 font-mono text-fg-muted">
                    <div>via {owned.method}</div>
                    <div>tx {shortHash(owned.txHash)}</div>
                    <div>credits {owned.meterCredits}</div>
                    <div>runs {owned.invocations}</div>
                    <div>spent {formatUsdc(owned.totalSpent)}</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm">
              <Stat icon={Package} label="Unlocks" value={String(skill.unlocks)} />
              <Stat
                icon={Fuel}
                label="Invocations"
                value={skill.invocations.toLocaleString()}
              />
              <Stat label="Revenue" value={formatUsdc(skill.revenueUsd)} />
              <Stat label="Reputation" value={String(skill.reputation)} />
            </CardContent>
          </Card>

          {live.length > 0 && (
            <Card className="border-success/30">
              <CardContent className="space-y-1 p-4 text-xs">
                <div className="font-medium text-success">Live proof rows</div>
                {live.map((r) => (
                  <div key={r.txHash} className="font-mono text-fg-muted">
                    {formatUsdc(r.priceUsd)} · {shortHash(r.txHash)}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-fg-subtle">
        {Icon && <Icon className="size-3" />}
        {label}
      </div>
      <div className="mt-0.5 font-semibold tabular">{value}</div>
    </div>
  );
}
