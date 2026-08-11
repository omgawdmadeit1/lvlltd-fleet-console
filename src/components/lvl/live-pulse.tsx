import { useEffect } from "react";
import { useLvlStore } from "@/lib/lvl/store";

/** Background simulator for live commerce feed activity. */
export function LivePulse() {
  const tick = useLvlStore((s) => s.tickLiveEvent);
  const live = useLvlStore((s) => s.livePulse);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      if (Math.random() > 0.35) tick();
    }, 4200);
    return () => window.clearInterval(id);
  }, [live, tick]);

  return null;
}
