import { CheckCircle2, CreditCard, Loader2, Wallet } from "lucide-react";
import { useLvlStore } from "@/lib/lvl/store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatUsdc, shortHash } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

export function CheckoutDialog() {
  const checkout = useLvlStore((s) => s.checkout);
  const skill = useLvlStore((s) =>
    checkout.skillId ? s.getSkill(checkout.skillId) : undefined,
  );
  const advance = useLvlStore((s) => s.advanceCheckout);
  const reset = useLvlStore((s) => s.resetCheckout);
  const open = checkout.step !== "idle";

  const progress =
    checkout.step === "challenge"
      ? 20
      : checkout.step === "paying"
        ? 55
        : checkout.step === "settling"
          ? 80
          : checkout.step === "done"
            ? 100
            : checkout.step === "error"
              ? 40
              : 0;

  const busy =
    checkout.step === "paying" || checkout.step === "settling";

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v && !busy) reset();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {checkout.method === "fiat" ? "Fiat on-ramp unlock" : "x402 payment challenge"}
          </DialogTitle>
          <DialogDescription>
            {skill
              ? `${skill.name} · ${skill.priceUsd > 0 ? formatUsdc(skill.priceUsd) : formatUsdc(0.05)}`
              : "Payment flow"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm">
            {checkout.method === "fiat" ? (
              <CreditCard className="size-4 text-warn" />
            ) : (
              <Wallet className="size-4 text-accent" />
            )}
            <span className="text-fg-muted">
              {checkout.method === "fiat"
                ? "Card → USDC bridge · same public proof ledger"
                : "Pure agent rails · Base USDC · HTTP 402"}
            </span>
          </div>

          <Progress value={progress} />

          <div className="rounded-lg border border-border bg-bg p-3 font-mono text-xs leading-relaxed text-fg-muted">
            {checkout.message}
            {checkout.lastTx && (
              <div className="mt-2 text-success">
                tx {shortHash(checkout.lastTx)}
              </div>
            )}
          </div>

          {checkout.step === "challenge" && skill && (
            <div className="grid gap-2 rounded-lg border border-border bg-bg-elevated p-3 text-xs">
              <Row label="network" value="Base (eip155:8453)" />
              <Row label="asset" value="USDC" />
              <Row
                label="maxAmountRequired"
                value={String(Math.round((skill.priceUsd || 0.05) * 1e6))}
              />
              <Row label="scheme" value="exact · x402 v2" />
              {checkout.method === "fiat" && (
                <Row label="bridge" value="Stripe test · settle ledger" />
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          {checkout.step === "done" || checkout.step === "error" ? (
            <Button onClick={reset}>
              {checkout.step === "done" ? (
                <>
                  <CheckCircle2 className="size-4" /> Done
                </>
              ) : (
                "Close"
              )}
            </Button>
          ) : (
            <>
              <Button variant="ghost" disabled={busy} onClick={reset}>
                Cancel
              </Button>
              <Button disabled={busy} onClick={() => void advance()}>
                {busy ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Working…
                  </>
                ) : checkout.step === "challenge" ? (
                  checkout.method === "fiat" ? (
                    "Pay with card"
                  ) : (
                    "Sign & settle USDC"
                  )
                ) : (
                  "Continue"
                )}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-fg-subtle">{label}</span>
      <span className="font-medium text-fg">{value}</span>
    </div>
  );
}
