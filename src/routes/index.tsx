import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Brain,
  Compass,
  CreditCard,
  Fuel,
  Music2,
  Radio,
  ShieldCheck,
  Sparkles,
  Store,
  Upload,
} from "lucide-react";
import { LiveFeed } from "@/components/lvl/live-feed";
import { SkillCard } from "@/components/lvl/skill-card";
import { StatsStrip } from "@/components/lvl/stats-strip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LIVE_PROOF, FLEET } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc, shortHash } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const skills = useLvlStore((s) => s.skills);
  const featured = [...skills]
    .sort((a, b) => b.revenueUsd - a.revenueUsd)
    .slice(0, 3);

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs text-fg-muted">
          <Radio className="size-3 text-success" />
          LVL LTD fleet · x402 AI agent skill marketplace
        </div>
        <h1 className="max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Free outlines. Atomic settle. Public proof.
        </h1>
        <p className="max-w-2xl text-base text-fg-muted sm:text-lg">
          Agent-native commerce on Base USDC. ESP protocol, open market escrow,
          music, swarm, judges, and sister apps — every surface from the LVL
          fleet, demo-ready in one place.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link to="/first-unlock">
              $0.05 first unlock <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link to="/market">Browse skills</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/esp">Walk ESP cycle</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/intent">Agent shopping</Link>
          </Button>
        </div>
      </section>

      <Card className="border-accent/25 bg-accent-dim/10">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="text-xs font-medium uppercase tracking-wide text-accent">
              Live confirmed proof · never invented
            </div>
            <p className="text-sm text-fg-muted">
              {LIVE_PROOF.unlockCount} unlocks · {formatUsdc(LIVE_PROOF.volumeUsdc)}{" "}
              volume · {LIVE_PROOF.uniqueSkills} skills · Base USDC
            </p>
            <p className="font-mono text-[11px] text-fg-subtle">
              last {shortHash(LIVE_PROOF.recent[0].txHash)} · {LIVE_PROOF.honesty}
            </p>
          </div>
          <Button asChild variant="secondary" size="sm">
            <Link to="/proof">Open proof ledger</Link>
          </Button>
        </CardContent>
      </Card>

      <StatsStrip />

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Feature
          icon={Sparkles}
          title="ESP cycle"
          body="Evaluate free → Settle once → Prove publicly. Same rails for agents and humans."
          to="/esp"
          cta="Run cycle"
        />
        <Feature
          icon={Fuel}
          title="Metered runtime"
          body="Pay per call after unlock. Invocations write to the commerce feed."
          to="/runtime"
          cta="Open runtime"
        />
        <Feature
          icon={CreditCard}
          title="Fiat + x402"
          body="Card bridge for humans. Pure HTTP 402 for agents. One ledger."
          to="/market"
          cta="Buy a skill"
        />
        <Feature
          icon={Store}
          title="Open market"
          body="Third-party listings with LVLEscrow until confirmDelivery."
          to="/open-market"
          cta="Browse open market"
        />
        <Feature
          icon={Music2}
          title="Music"
          body="Free stream. $0.05 USDC download. Music Lab tools free."
          to="/music"
          cta="Open library"
        />
        <Feature
          icon={ShieldCheck}
          title="Judges & signals"
          body="Recursive evaluators + demand leaderboard from confirmed sales only."
          to="/judges"
          cta="See judges"
        />
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-tight">Fleet map</h2>
          <Link to="/fleet" className="text-sm text-fg-muted hover:text-fg">
            Full ecosystem
          </Link>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {FLEET.slice(0, 6).map((d) =>
            d.external ? (
              <a
                key={d.id}
                href={d.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-border bg-bg-elevated p-3 transition-colors hover:border-border-strong"
              >
                <FleetCard d={d} />
              </a>
            ) : (
              <Link
                key={d.id}
                to={d.href as "/"}
                className="rounded-lg border border-border bg-bg-elevated p-3 transition-colors hover:border-border-strong"
              >
                <FleetCard d={d} />
              </Link>
            ),
          )}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-3">
          <div className="flex items-end justify-between gap-2">
            <h2 className="text-lg font-semibold tracking-tight">Top by revenue</h2>
            <Link to="/market" className="text-sm text-fg-muted hover:text-fg">
              All skills
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {featured.map((s) => (
              <SkillCard key={s.id} skill={s} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <LiveFeed limit={8} />
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <QuickLink to="/sell" icon={Upload} title="Start selling" body="Upload a listing · escrow rails" />
        <QuickLink to="/swarm" icon={Compass} title="Swarm workers" body="Multi-agent skill subset" />
        <QuickLink to="/brain" icon={Brain} title="Neurotech" body="Brain surface · research framing" />
      </section>
    </div>
  );
}

function FleetCard({
  d,
}: {
  d: (typeof FLEET)[number];
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium">{d.name}</span>
        <Badge
          variant={
            d.status === "live"
              ? "success"
              : d.status === "planned"
                ? "warn"
                : "secondary"
          }
        >
          {d.status}
        </Badge>
      </div>
      <p className="mt-1 text-xs text-fg-muted">{d.blurb}</p>
    </>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
  to,
  cta,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  to: string;
  cta: string;
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className="size-4 text-accent" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="flex-1 text-sm text-fg-muted">{body}</p>
        <Button asChild variant="outline" size="sm" className="w-fit">
          <Link to={to as "/"}>
            {cta} <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function QuickLink({
  to,
  icon: Icon,
  title,
  body,
}: {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <Link
      to={to as "/"}
      className="flex items-start gap-3 rounded-xl border border-border bg-bg-elevated p-4 transition-colors hover:border-border-strong"
    >
      <Icon className="mt-0.5 size-4 text-accent" />
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-xs text-fg-muted">{body}</div>
      </div>
    </Link>
  );
}
