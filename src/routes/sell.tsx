import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLvlStore } from "@/lib/lvl/store";

export const Route = createFileRoute("/sell")({
  component: SellPage,
});

function SellPage() {
  const publish = useLvlStore((s) => s.publishListing);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [price, setPrice] = useState("2.50");
  const [seller, setSeller] = useState("you");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const listing = publish({
      title,
      summary,
      priceUsd: parseFloat(price) || 0.05,
      seller,
    });
    toast.success("Listing published", {
      description: `${listing.title} · escrow ready`,
    });
    setTitle("");
    setSummary("");
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs text-fg-muted">
          <Upload className="size-3" />
          Hub · Upload
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Start selling</h1>
        <p className="text-sm text-fg-muted">
          Publish to the open marketplace. Funds hold in LVLEscrow until the
          buyer confirms delivery. Free-tier fee 15%.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">New listing</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-3">
            <Field label="Title">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Agent CRM Lite Pack"
                required
              />
            </Field>
            <Field label="Summary">
              <Input
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="What does the sealed pack do?"
                required
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price (USDC)">
                <Input
                  type="number"
                  min="0.05"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </Field>
              <Field label="Seller handle">
                <Input
                  value={seller}
                  onChange={(e) => setSeller(e.target.value)}
                />
              </Field>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button type="submit">Publish listing</Button>
              <Button type="button" variant="outline" asChild>
                <Link to="/open-market">View open market</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-fg-subtle">{label}</span>
      {children}
    </label>
  );
}
