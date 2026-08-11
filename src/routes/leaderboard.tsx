import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LiveFeed } from "@/components/lvl/live-feed";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/leaderboard")({
  component: LeaderboardPage,
});

function LeaderboardPage() {
  const skills = useLvlStore((s) => s.skills);
  const ledger = useLvlStore((s) => s.ledger);

  const ranked = useMemo(
    () =>
      [...skills].sort(
        (a, b) =>
          b.revenueUsd + b.invocations * 0.01 - (a.revenueUsd + a.invocations * 0.01),
      ),
    [skills],
  );

  const chartData = useMemo(
    () =>
      ranked.slice(0, 6).map((s) => ({
        name: s.name.length > 16 ? `${s.name.slice(0, 14)}…` : s.name,
        revenue: +s.revenueUsd.toFixed(2),
        runs: s.invocations,
      })),
    [ranked],
  );

  const methodMix = useMemo(() => {
    const counts = { x402: 0, fiat: 0, meter: 0 };
    for (const e of ledger) counts[e.method] += 1;
    return counts;
  }, [ledger]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs text-fg-muted">
          Feature 3 · Live commerce signals
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Signals</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Leaderboard and method mix derived only from ledger events and skill
          counters. Zero unlocks still means “no data yet” — never invented.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <MixCard label="x402 unlocks" value={methodMix.x402} tone="success" />
        <MixCard label="Fiat bridges" value={methodMix.fiat} tone="warn" />
        <MixCard label="Meter runs" value={methodMix.meter} tone="accent" />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Revenue leaders</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={40}
                />
                <Tooltip
                  contentStyle={{
                    background: "#121214",
                    border: "1px solid #27272a",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "#f4f4f5" }}
                />
                <Bar dataKey="revenue" fill="#67e8f9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <LiveFeed limit={10} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Skill leaderboard</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-fg-subtle">
              <tr className="border-b border-border">
                <th className="pb-2 pr-3 font-medium">#</th>
                <th className="pb-2 pr-3 font-medium">Skill</th>
                <th className="pb-2 pr-3 font-medium">Model</th>
                <th className="pb-2 pr-3 font-medium">Unlocks</th>
                <th className="pb-2 pr-3 font-medium">Runs</th>
                <th className="pb-2 pr-3 font-medium">Revenue</th>
                <th className="pb-2 font-medium">Rep</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((s, i) => (
                <tr key={s.id} className="border-b border-border/60">
                  <td className="py-2.5 pr-3 tabular text-fg-subtle">{i + 1}</td>
                  <td className="py-2.5 pr-3">
                    <Link
                      to="/skill/$id"
                      params={{ id: s.id }}
                      className="font-medium hover:text-accent"
                    >
                      {s.name}
                    </Link>
                    <div className="text-xs text-fg-subtle">{s.sellerName}</div>
                  </td>
                  <td className="py-2.5 pr-3">
                    <Badge
                      variant={
                        s.pricingModel === "metered"
                          ? "accent"
                          : s.pricingModel === "hybrid"
                            ? "warn"
                            : "outline"
                      }
                    >
                      {s.pricingModel}
                    </Badge>
                  </td>
                  <td className="py-2.5 pr-3 tabular">{s.unlocks}</td>
                  <td className="py-2.5 pr-3 tabular">
                    {s.invocations.toLocaleString()}
                  </td>
                  <td className="py-2.5 pr-3 tabular font-medium">
                    {formatUsdc(s.revenueUsd)}
                  </td>
                  <td className="py-2.5 tabular">{s.reputation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

function MixCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "success" | "warn" | "accent";
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-xs uppercase tracking-wide text-fg-subtle">{label}</div>
        <div className="mt-1 flex items-end justify-between">
          <div className="text-2xl font-semibold tabular">{value}</div>
          <Badge variant={tone}>live</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
