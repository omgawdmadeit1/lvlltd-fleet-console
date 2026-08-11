import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SkillCard } from "@/components/lvl/skill-card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLvlStore } from "@/lib/lvl/store";

export const Route = createFileRoute("/market")({
  component: MarketPage,
});

function MarketPage() {
  const skills = useLvlStore((s) => s.skills);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");

  const list = useMemo(() => {
    return skills
      .filter((s) => {
        if (filter === "metered") return s.pricingModel !== "unlock";
        if (filter === "unlock") return s.pricingModel === "unlock";
        if (filter === "hybrid") return s.pricingModel === "hybrid";
        return true;
      })
      .filter((s) => {
        if (!q.trim()) return true;
        const hay = `${s.name} ${s.summary} ${s.category} ${s.tags.join(" ")}`.toLowerCase();
        return hay.includes(q.toLowerCase());
      })
      .sort((a, b) => b.revenueUsd - a.revenueUsd);
  }, [skills, q, filter]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Skill market</h1>
        <p className="text-sm text-fg-muted">
          Free outlines · x402 USDC or fiat bridge · sealed packs after proof
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search skills…"
            className="pl-9"
          />
        </div>
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="metered">Metered</TabsTrigger>
            <TabsTrigger value="hybrid">Hybrid</TabsTrigger>
            <TabsTrigger value="unlock">Unlock</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <SkillCard key={s.id} skill={s} />
        ))}
      </div>

      {list.length === 0 && (
        <p className="py-12 text-center text-sm text-fg-muted">
          No skills match that filter.
        </p>
      )}
    </div>
  );
}
