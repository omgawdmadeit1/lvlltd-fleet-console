import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DOC_SECTIONS } from "@/data/fleet";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/docs")({
  component: DocsPage,
});

function DocsPage() {
  const [active, setActive] = useState<string>(DOC_SECTIONS[0].id);
  const section = DOC_SECTIONS.find((s) => s.id === active) ?? DOC_SECTIONS[0];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Docs & how-to</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Get started, ESP, agent shopping, packaging trust, networks, and open
          market escrow — condensed from lvlltd.com learn/how-to surfaces.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
          {DOC_SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              className={cn(
                "rounded-md px-3 py-2 text-left text-sm whitespace-nowrap",
                active === s.id
                  ? "bg-bg-subtle font-medium text-fg"
                  : "text-fg-muted hover:bg-bg-subtle hover:text-fg",
              )}
            >
              {s.title}
            </button>
          ))}
        </nav>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-relaxed text-fg-muted">{section.body}</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">no subscriptions</Badge>
              <Badge variant="outline">pay per unlock</Badge>
              <Badge variant="outline">Base USDC</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link to="/get-started">Get started guide</Link>
              </Button>
              <Button asChild size="sm" variant="secondary">
                <Link to="/first-unlock">$0.05 canary</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/esp">ESP interactive</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/intent">Agent shopping</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Agent purchase sequence</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-1.5 pl-5 font-mono text-xs text-fg-muted">
            <li>GET /api/esp (discover protocol)</li>
            <li>GET /api/esp?skill=ID&phase=evaluate (free)</li>
            <li>GET /api/pay?skill=ID → 402</li>
            <li>Transfer USDC on Base</li>
            <li>POST /api/pay X-PAYMENT txHash + skill</li>
            <li>GET /api/proof?skill=ID (only success truth)</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
