import { createFileRoute, Link } from "@tanstack/react-router";
import { Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JUDGES } from "@/data/fleet";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/judges")({
  component: JudgesPage,
});

function JudgesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs text-fg-muted">
          <Scale className="size-3" />
          Recursive evaluator market
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Judges</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Evaluators are ESP skills. Free outline first. Quality scores are null
          until confirmed unlocks exist on the public ledger — never fabricated
          stars.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {JUDGES.map((j) => (
          <Card key={j.id}>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle className="text-base">{j.name}</CardTitle>
                <div className="mt-1 flex flex-wrap gap-1">
                  <Badge variant="secondary">{j.kind}</Badge>
                  <Badge variant="outline">{j.role}</Badge>
                  {j.seed && <Badge variant="accent">seed</Badge>}
                </div>
              </div>
              <span className="font-semibold tabular">
                {formatUsdc(j.priceUsd)}
              </span>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-fg-muted">{j.summary}</p>
              <div className="text-[11px] text-fg-subtle">
                quality_score: null · no confirmed unlocks (honest)
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline">
                  <Link to="/esp" search={{ skill: j.id } as never}>
                    Free evaluate
                  </Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/skill/$id" params={{ id: j.id }}>
                    Skill page
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
