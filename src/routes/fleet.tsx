import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FLEET } from "@/data/fleet";

export const Route = createFileRoute("/fleet")({
  component: FleetPage,
});

function FleetPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Fleet & ecosystem</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Multi-domain agent commerce map: skills, open market, music, swarm,
          studio, neurotech, and sister products. One treasury · Base USDC.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {FLEET.map((d) => {
          const inner = (
            <>
              <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
                <CardTitle className="text-base">{d.name}</CardTitle>
                <div className="flex items-center gap-1.5">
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
                  {d.buyable && <Badge variant="outline">buyable</Badge>}
                  {d.external && <ExternalLink className="size-3.5 text-fg-subtle" />}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-xs text-fg-subtle">{d.role}</p>
                <p className="text-sm text-fg-muted">{d.blurb}</p>
                <div className="flex flex-wrap gap-1">
                  {d.tags.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </>
          );

          if (d.external) {
            return (
              <a
                key={d.id}
                href={d.href}
                target="_blank"
                rel="noreferrer"
                className="block transition-opacity hover:opacity-90"
              >
                <Card className="h-full">{inner}</Card>
              </a>
            );
          }

          return (
            <Link key={d.id} to={d.href as "/"} className="block">
              <Card className="h-full transition-colors hover:border-border-strong">
                {inner}
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
