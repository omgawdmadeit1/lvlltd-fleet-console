import { Link } from "@tanstack/react-router";
import { ArrowRight, Fuel, Package } from "lucide-react";
import type { Skill } from "@/data/skills";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatUsdc } from "@/lib/utils";
import { useLvlStore } from "@/lib/lvl/store";

export function SkillCard({ skill }: { skill: Skill }) {
  const owned = useLvlStore((s) => s.isOwned(skill.id));

  return (
    <Card className="group flex h-full flex-col transition-colors hover:border-border-strong">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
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
              {owned && <Badge variant="success">owned</Badge>}
            </div>
            <CardTitle className="text-base leading-snug">{skill.name}</CardTitle>
          </div>
          <div className="text-right">
            {skill.pricingModel === "metered" ? (
              <div className="text-sm font-semibold tabular text-accent">
                {formatUsdc(skill.meterPriceUsd ?? 0)}
                <span className="block text-[10px] font-normal text-fg-subtle">
                  / {skill.meterUnit}
                </span>
              </div>
            ) : (
              <div className="text-sm font-semibold tabular">
                {formatUsdc(skill.priceUsd)}
                {skill.pricingModel === "hybrid" && (
                  <span className="block text-[10px] font-normal text-fg-subtle">
                    + {formatUsdc(skill.meterPriceUsd ?? 0)}/{skill.meterUnit}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="line-clamp-2 flex-1 text-sm text-fg-muted">{skill.summary}</p>
        <div className="flex items-center justify-between text-xs text-fg-subtle">
          <span className="inline-flex items-center gap-1">
            <Package className="size-3" />
            {skill.unlocks} unlocks
          </span>
          {skill.invocations > 0 && (
            <span className="inline-flex items-center gap-1">
              <Fuel className="size-3" />
              {skill.invocations.toLocaleString()} runs
            </span>
          )}
          <span>rep {skill.reputation}</span>
        </div>
        <Link
          to="/skill/$id"
          params={{ id: skill.id }}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-border bg-bg-subtle text-sm font-medium text-fg transition-colors group-hover:border-border-strong group-hover:bg-bg-elevated"
        >
          Open skill
          <ArrowRight className="size-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
