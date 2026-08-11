import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { intentMatch, JUDGES } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/intent")({
  component: IntentPage,
});

function IntentPage() {
  const skills = useLvlStore((s) => s.skills);
  const [q, setQ] = useState("research and agent memory");
  const [submitted, setSubmitted] = useState(q);

  const matches = useMemo(
    () => intentMatch(submitted, skills, 8),
    [submitted, skills],
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Agent shopping</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Natural-language goal → ranked skills (semantic TF-IDF demo). Free
          evaluate before settle. Suggested judges for recursive evaluation.
        </p>
      </div>

      <form
        className="flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(q);
        }}
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
            placeholder="Describe your agent goal…"
          />
        </div>
        <Button type="submit">Match skills</Button>
      </form>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-3">
          <h2 className="text-sm font-medium text-fg-subtle">Matches</h2>
          {matches.length === 0 && (
            <p className="text-sm text-fg-muted">No matches — try different terms.</p>
          )}
          {matches.map(({ skill, score }, i) => (
            <Card key={skill.id}>
              <CardContent className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-fg-subtle">#{i + 1}</span>
                    <span className="font-medium">{skill.name}</span>
                    <Badge variant="outline">score {score.toFixed(2)}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-fg-muted line-clamp-2">
                    {skill.summary}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-sm font-semibold tabular">
                    {formatUsdc(skill.priceUsd || skill.meterPriceUsd || 0)}
                  </span>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/skill/$id" params={{ id: skill.id }}>
                      Open
                    </Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link to="/esp" search={{ skill: skill.id } as never}>
                      ESP
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="lg:col-span-2 h-fit">
          <CardHeader>
            <CardTitle className="text-base">Suggested judges</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {JUDGES.filter((j) => j.seed).map((j) => (
              <div
                key={j.id}
                className="rounded-lg border border-border bg-bg p-3 text-sm"
              >
                <div className="font-medium">{j.name}</div>
                <div className="text-xs text-fg-muted">
                  {formatUsdc(j.priceUsd)} · free eval first
                </div>
              </div>
            ))}
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link to="/judges">All judges</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
