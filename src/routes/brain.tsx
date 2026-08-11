import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain } from "lucide-react";
import { SkillCard } from "@/components/lvl/skill-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLvlStore } from "@/lib/lvl/store";

export const Route = createFileRoute("/brain")({
  component: BrainPage,
});

const NEURO_IDS = [
  "brain-computer-interface-patterns",
  "neuro-signal-processing",
  "cognitive-load-monitor",
  "neuro-feedback-loop-designer",
  "ethical-neurotech-guardrails",
];

function BrainPage() {
  const skills = useLvlStore((s) => s.skills);
  const neuro = skills.filter(
    (s) => s.category === "Neurotech" || NEURO_IDS.includes(s.id),
  );
  // fallback: show related if none tagged Neurotech in catalog yet
  const list =
    neuro.length > 0
      ? neuro
      : skills.filter((s) =>
          ["long-term-memory-weaver", "agent-memory", "code-security-auditor"].includes(
            s.id,
          ),
        );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-warn/30 bg-warn/10 px-3 py-1 text-xs text-warn">
          <Brain className="size-3" />
          Planned product surface · use /brain path only
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Brain / Neurotech</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Research and engineering education only — not clinical device advice.
          Related sealed packs live on the main catalog with free outlines.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Guardrails</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge variant="outline">consent</Badge>
          <Badge variant="outline">data minimization</Badge>
          <Badge variant="outline">non-medical claims</Badge>
          <Badge variant="outline">dual-use review</Badge>
          <p className="w-full text-xs text-fg-subtle">
            brain.lvlltd.com is intentionally unavailable until DNS is
            provisioned. Prefer this path.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <SkillCard key={s.id} skill={s} />
        ))}
      </div>

      <Link to="/market" className="text-sm text-accent hover:underline">
        Browse full catalog
      </Link>
    </div>
  );
}
