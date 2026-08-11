import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/music-lab")({
  component: MusicLabPage,
});

const STEPS = 16;
const GENRES = ["House", "Techno", "Hip-Hop", "Ambient", "Trap"] as const;

function MusicLabPage() {
  const [steps, setSteps] = useState(() =>
    Array.from({ length: STEPS }, (_, i) => i % 4 === 0 || i === 6 || i === 10),
  );
  const [genre, setGenre] = useState<(typeof GENRES)[number]>("House");
  const [cutoff, setCutoff] = useState(62);
  const [resonance, setResonance] = useState(28);
  const [playing, setPlaying] = useState(false);

  const pattern = useMemo(() => steps.map((on) => (on ? "■" : "·")).join(""), [steps]);

  function applyGenre(g: (typeof GENRES)[number]) {
    setGenre(g);
    const seeds: Record<string, number[]> = {
      House: [0, 4, 8, 12, 6, 14],
      Techno: [0, 2, 4, 6, 8, 10, 12, 14],
      "Hip-Hop": [0, 3, 8, 11],
      Ambient: [0, 7, 12],
      Trap: [0, 4, 7, 8, 12, 14],
    };
    const on = new Set(seeds[g]);
    setSteps(Array.from({ length: STEPS }, (_, i) => on.has(i)));
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs text-fg-muted">
          <Music2 className="size-3" />
          Free browser tools · not skill catalog
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Music Lab</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          AS3340-class modular voice sketch, Eurorack-style cutoff, and a
          16-step drum sequencer with AI genre patterns.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">16-step drum sequencer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-8 gap-1.5">
              {steps.map((on, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    setSteps((prev) => prev.map((v, j) => (j === i ? !v : v)))
                  }
                  className={cn(
                    "aspect-square rounded-md border text-[10px] font-mono transition-colors",
                    on
                      ? "border-accent bg-accent text-primary-fg"
                      : "border-border bg-bg text-fg-subtle hover:border-border-strong",
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {GENRES.map((g) => (
                <Button
                  key={g}
                  size="sm"
                  variant={genre === g ? "default" : "outline"}
                  onClick={() => applyGenre(g)}
                >
                  {g}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setPlaying((p) => !p)}>
                {playing ? "Stop" : "Play pattern"}
              </Button>
              <Button
                variant="secondary"
                onClick={() => setSteps(Array(STEPS).fill(false))}
              >
                Clear
              </Button>
            </div>
            <pre className="rounded-lg border border-border bg-bg p-3 font-mono text-xs text-fg-muted">
              pattern: {pattern}
              {playing ? "\ntransport: running (demo)" : ""}
            </pre>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Modular voice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="block space-y-2">
              <span className="flex justify-between text-xs text-fg-subtle">
                Cutoff <span className="tabular">{cutoff}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={cutoff}
                onChange={(e) => setCutoff(+e.target.value)}
                className="w-full accent-[var(--color-accent)]"
              />
            </label>
            <label className="block space-y-2">
              <span className="flex justify-between text-xs text-fg-subtle">
                Resonance <span className="tabular">{resonance}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={resonance}
                onChange={(e) => setResonance(+e.target.value)}
                className="w-full accent-[var(--color-accent)]"
              />
            </label>
            <div className="h-24 rounded-lg border border-border bg-bg p-3">
              <div
                className="h-full rounded-md bg-gradient-to-r from-accent-dim via-accent/40 to-accent-dim"
                style={{
                  clipPath: `polygon(0 100%, 0 ${100 - cutoff * 0.5}%, ${resonance}% ${100 - cutoff}%, 100% ${80 - resonance * 0.2}%, 100% 100%)`,
                }}
              />
            </div>
            <p className="text-xs text-fg-muted">
              Expo calibration sketch for 1V/oct. Free tools — paid downloads
              live on the Music library.
            </p>
            <Button asChild variant="outline">
              <Link to="/music">Open music library</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
