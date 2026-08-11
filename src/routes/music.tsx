import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Download, Pause, Play } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MUSIC_TRACKS } from "@/data/fleet";
import { useLvlStore } from "@/lib/lvl/store";
import { formatUsdc } from "@/lib/utils";

export const Route = createFileRoute("/music")({
  component: MusicPage,
});

function MusicPage() {
  const purchased = useLvlStore((s) => s.purchasedTracks);
  const streaming = useLvlStore((s) => s.streamingTrackId);
  const buyTrack = useLvlStore((s) => s.buyTrack);
  const setStreaming = useLvlStore((s) => s.setStreaming);
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("all");

  const genres = useMemo(
    () => ["all", ...Array.from(new Set(MUSIC_TRACKS.map((t) => t.genre)))],
    [],
  );

  const list = useMemo(() => {
    return MUSIC_TRACKS.filter((t) => {
      if (genre !== "all" && t.genre !== genre) return false;
      if (!q.trim()) return true;
      const hay = `${t.title} ${t.artist} ${t.genre}`.toLowerCase();
      return hay.includes(q.toLowerCase());
    });
  }, [q, genre]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Music library</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Free stream. Paid download $0.05 USDC via x402 on the same Base
          treasury. Genre lanes only — archives use the Archives filter.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tracks…"
          className="sm:max-w-xs"
        />
        <Tabs value={genre} onValueChange={setGenre}>
          <TabsList className="flex h-auto flex-wrap">
            {genres.map((g) => (
              <TabsTrigger key={g} value={g} className="capitalize">
                {g}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="space-y-2">
        {list.map((t) => {
          const owned = purchased.includes(t.id);
          const playing = streaming === t.id;
          return (
            <Card key={t.id}>
              <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{t.title}</span>
                    <Badge variant="outline">{t.genre}</Badge>
                    {owned && <Badge variant="success">downloaded</Badge>}
                  </div>
                  <div className="text-xs text-fg-muted">
                    {t.artist} · {Math.floor(t.durationSec / 60)}:
                    {String(t.durationSec % 60).padStart(2, "0")}
                    {t.bpm ? ` · ${t.bpm} bpm` : ""}
                  </div>
                  {playing && (
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-subtle">
                      <div className="h-full w-2/5 animate-pulse rounded-full bg-accent" />
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setStreaming(playing ? null : t.id)}
                  >
                    {playing ? (
                      <Pause className="size-3.5" />
                    ) : (
                      <Play className="size-3.5" />
                    )}
                    {playing ? "Stop" : "Stream free"}
                  </Button>
                  <Button
                    size="sm"
                    disabled={owned}
                    onClick={() => {
                      const ok = buyTrack(t.id);
                      toast[ok ? "success" : "error"](
                        ok
                          ? owned
                            ? "Already owned"
                            : `Downloaded · ${formatUsdc(t.priceUsd)}`
                          : "Insufficient USDC",
                      );
                    }}
                  >
                    <Download className="size-3.5" />
                    {owned ? "Owned" : formatUsdc(t.priceUsd)}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
