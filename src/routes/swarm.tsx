import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { SkillCard } from "@/components/lvl/skill-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SWARM_SKILL_IDS } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";

export const Route = createFileRoute("/swarm")({
  component: SwarmPage,
});

function SwarmPage() {
  const skills = useLvlStore((s) => s.skills);
  const swarm = useMemo(() => {
    const set = new Set(SWARM_SKILL_IDS as readonly string[]);
    return skills.filter((s) => set.has(s.id));
  }, [skills]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Swarm</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Curated multi-agent worker subset ({swarm.length} skills). Same
          price_usd as main catalog. Confirmed sales only on apex proof —
          swarm smoke pointers are never summed into GMV.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Orchestration notes</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2 text-sm text-fg-muted">
          <Badge variant="secondary">22 buyable target</Badge>
          <Badge variant="outline">overlap with main catalog</Badge>
          <Badge variant="outline">x402 settle</Badge>
          <Badge variant="outline">proof → apex only</Badge>
          <p className="w-full text-xs">
            Delisted credibility IDs are not for sale. Prefer{" "}
            <Link to="/proof" className="text-accent hover:underline">
              /proof
            </Link>{" "}
            for success truth.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {swarm.map((s) => (
          <SkillCard key={s.id} skill={s} />
        ))}
      </div>
    </div>
  );
}
