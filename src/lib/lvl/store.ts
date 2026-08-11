import { create } from "zustand";
import {
  type LedgerEvent,
  type OwnedSkill,
  type Skill,
  SKILLS,
  SELLERS,
  seedLedger,
} from "@/data/skills";
import {
  type OpenListing,
  SEED_OPEN_LISTINGS,
  MUSIC_TRACKS,
} from "@/data/fleet";
import { randomHex } from "@/lib/utils";

export type PayMethod = "x402" | "fiat";

type CheckoutState = {
  skillId: string | null;
  method: PayMethod;
  step: "idle" | "challenge" | "paying" | "settling" | "done" | "error";
  message: string;
  lastTx: string | null;
};

type MeterResult = {
  ok: boolean;
  skillId: string;
  costUsd: number;
  output: string;
  txHash: string;
  ts: number;
};

type LvlState = {
  skills: Skill[];
  sellers: typeof SELLERS;
  ledger: LedgerEvent[];
  owned: OwnedSkill[];
  walletBalance: number;
  walletAddress: string;
  checkout: CheckoutState;
  lastMeter: MeterResult | null;
  livePulse: boolean;
  openListings: OpenListing[];
  purchasedTracks: string[];
  purchasedMerch: string[];
  streamingTrackId: string | null;
  startCheckout: (skillId: string, method: PayMethod) => void;
  advanceCheckout: () => Promise<void>;
  resetCheckout: () => void;
  invokeMeter: (skillId: string, input: string) => Promise<MeterResult>;
  addMeterCredits: (skillId: string, credits: number) => void;
  togglePulse: () => void;
  tickLiveEvent: () => void;
  getSkill: (id: string) => Skill | undefined;
  isOwned: (id: string) => boolean;
  getOwned: (id: string) => OwnedSkill | undefined;
  publishListing: (input: {
    title: string;
    summary: string;
    priceUsd: number;
    seller: string;
  }) => OpenListing;
  buyOpenListing: (id: string) => boolean;
  confirmDelivery: (id: string) => void;
  buyTrack: (trackId: string) => boolean;
  setStreaming: (trackId: string | null) => void;
  buyMerch: (merchId: string, priceUsd: number) => boolean;
  topUpWallet: (amount: number) => void;
};

const initialCheckout: CheckoutState = {
  skillId: null,
  method: "x402",
  step: "idle",
  message: "",
  lastTx: null,
};

function bumpSkillStats(
  skills: Skill[],
  skillId: string,
  kind: "unlock" | "meter",
  amount: number,
): Skill[] {
  return skills.map((s) => {
    if (s.id !== skillId) return s;
    return {
      ...s,
      unlocks: kind === "unlock" ? s.unlocks + 1 : s.unlocks,
      invocations: kind === "meter" ? s.invocations + 1 : s.invocations,
      revenueUsd: +(s.revenueUsd + amount).toFixed(4),
    };
  });
}

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function buildMeterOutput(skill: Skill, input: string): string {
  const q = input.trim() || "default task";
  if (skill.id === "agent-memory") {
    return JSON.stringify(
      {
        op: "remember",
        key: q.slice(0, 24),
        stored: true,
        scope: "wallet",
        durability: "best-effort",
      },
      null,
      2,
    );
  }
  if (skill.id === "deep-research-synthesizer") {
    return JSON.stringify(
      {
        query: q,
        sections: [
          { title: "Facts", items: 4, confidence: 0.86 },
          { title: "Inferences", items: 3, confidence: 0.71 },
          { title: "Open questions", items: 2, confidence: 0.55 },
        ],
        sources: 9,
        brief: `Synthesized brief for “${q}” with citation graph attached.`,
      },
      null,
      2,
    );
  }
  if (skill.id === "code-security-auditor") {
    return JSON.stringify(
      {
        repo: q,
        findings: [
          { severity: "medium", rule: "hardcoded-secret-pattern", path: "src/config.ts" },
          { severity: "low", rule: "missing-timeout", path: "src/http.ts" },
        ],
        severity_counts: { critical: 0, high: 0, medium: 1, low: 1 },
        honesty: "Pattern scan only — not a guarantee of safety.",
      },
      null,
      2,
    );
  }
  return JSON.stringify(
    {
      skill: skill.id,
      input: q,
      status: "ok",
      note: `Metered invoke of ${skill.name} completed.`,
      latency_ms: 420 + Math.floor(Math.random() * 300),
    },
    null,
    2,
  );
}

export const useLvlStore = create<LvlState>((set, get) => ({
  skills: SKILLS,
  sellers: SELLERS,
  ledger: seedLedger(),
  owned: [],
  walletBalance: 25.0,
  walletAddress: "0x8E51…c4d1",
  checkout: { ...initialCheckout },
  lastMeter: null,
  livePulse: true,
  openListings: SEED_OPEN_LISTINGS,
  purchasedTracks: [],
  purchasedMerch: [],
  streamingTrackId: null,

  getSkill: (id) => get().skills.find((s) => s.id === id),
  isOwned: (id) => get().owned.some((o) => o.skillId === id),
  getOwned: (id) => get().owned.find((o) => o.skillId === id),

  topUpWallet: (amount) =>
    set((s) => ({ walletBalance: +(s.walletBalance + amount).toFixed(4) })),

  startCheckout: (skillId, method) => {
    const skill = get().getSkill(skillId);
    if (!skill) return;
    set({
      checkout: {
        skillId,
        method,
        step: "challenge",
        message:
          method === "x402"
            ? `HTTP 402 Payment Required — ${skill.priceUsd > 0 ? `$${skill.priceUsd.toFixed(2)}` : "canary"} USDC on Base`
            : `Fiat bridge — card charge $${skill.priceUsd > 0 ? skill.priceUsd.toFixed(2) : "0.05"} → settle USDC ledger`,
        lastTx: null,
      },
    });
  },

  advanceCheckout: async () => {
    const { checkout, skills, owned, walletBalance, walletAddress } = get();
    const skill = skills.find((s) => s.id === checkout.skillId);
    if (!skill || checkout.step === "idle" || checkout.step === "done") return;

    if (checkout.step === "challenge") {
      set({
        checkout: {
          ...checkout,
          step: "paying",
          message:
            checkout.method === "x402"
              ? "Signing EIP-3009 authorization and preparing PAYMENT-SIGNATURE…"
              : "Authorizing card · converting to USDC via bridge…",
        },
      });
      await wait(900);
      const next = get().checkout;
      if (next.step !== "paying") return;
      set({
        checkout: {
          ...next,
          step: "settling",
          message:
            checkout.method === "x402"
              ? "Settling on Base · waiting for inclusion…"
              : "Card captured · minting ledger unlock proof…",
        },
      });
      await wait(1100);
    } else if (checkout.step === "paying") {
      set({
        checkout: {
          ...checkout,
          step: "settling",
          message: "Finalizing settlement…",
        },
      });
      await wait(800);
    }

    const current = get().checkout;
    if (current.step !== "settling" && current.step !== "paying") return;

    const amount = skill.priceUsd > 0 ? skill.priceUsd : 0.05;
    if (checkout.method === "x402" && walletBalance < amount) {
      set({
        checkout: {
          ...current,
          step: "error",
          message: "Insufficient USDC balance. Top up wallet or use fiat bridge.",
        },
      });
      return;
    }

    const txHash = randomHex(64);
    const event: LedgerEvent = {
      id: `evt-live-${Date.now()}`,
      type: checkout.method === "fiat" ? "fiat_bridge" : "unlock",
      skillId: skill.id,
      skillName: skill.name,
      amountUsd: amount,
      method: checkout.method,
      txHash,
      wallet: walletAddress,
      sellerId: skill.sellerId,
      ts: Date.now(),
    };

    const already = owned.find((o) => o.skillId === skill.id);
    const nextOwned: OwnedSkill[] = already
      ? owned.map((o) =>
          o.skillId === skill.id
            ? {
                ...o,
                totalSpent: o.totalSpent + amount,
                meterCredits:
                  skill.pricingModel === "metered" || skill.pricingModel === "hybrid"
                    ? o.meterCredits + 25
                    : o.meterCredits,
              }
            : o,
        )
      : [
          ...owned,
          {
            skillId: skill.id,
            unlockedAt: Date.now(),
            method: checkout.method,
            txHash,
            meterCredits:
              skill.pricingModel === "metered" || skill.pricingModel === "hybrid"
                ? 25
                : 0,
            totalSpent: amount,
            invocations: 0,
          },
        ];

    set({
      ledger: [event, ...get().ledger].slice(0, 80),
      owned: nextOwned,
      skills: bumpSkillStats(get().skills, skill.id, "unlock", amount),
      walletBalance:
        checkout.method === "x402"
          ? +(get().walletBalance - amount).toFixed(4)
          : get().walletBalance,
      checkout: {
        ...current,
        step: "done",
        message: `Unlocked ${skill.name}. Proof written to public ledger.`,
        lastTx: txHash,
      },
    });
  },

  resetCheckout: () => set({ checkout: { ...initialCheckout } }),

  invokeMeter: async (skillId, input) => {
    const skill = get().getSkill(skillId);
    const ownedItem = get().getOwned(skillId);
    if (!skill) {
      return {
        ok: false,
        skillId,
        costUsd: 0,
        output: "Skill not found",
        txHash: "",
        ts: Date.now(),
      };
    }
    if (skill.pricingModel === "unlock") {
      return {
        ok: false,
        skillId,
        costUsd: 0,
        output: "This skill is unlock-only (no meter).",
        txHash: "",
        ts: Date.now(),
      };
    }
    if (skill.pricingModel !== "metered" && !ownedItem) {
      return {
        ok: false,
        skillId,
        costUsd: 0,
        output: "Unlock required before metered invoke (hybrid model).",
        txHash: "",
        ts: Date.now(),
      };
    }

    const cost = skill.meterPriceUsd ?? 0.01;
    const bal = get().walletBalance;
    const credits = ownedItem?.meterCredits ?? 0;
    const useCredits = credits > 0;

    if (!useCredits && bal < cost) {
      const fail: MeterResult = {
        ok: false,
        skillId,
        costUsd: cost,
        output: "Insufficient credits and USDC. Add credits or top up wallet.",
        txHash: "",
        ts: Date.now(),
      };
      set({ lastMeter: fail });
      return fail;
    }

    await wait(650);
    const txHash = randomHex(64);
    const output = buildMeterOutput(skill, input);

    const event: LedgerEvent = {
      id: `evt-meter-${Date.now()}`,
      type: "meter",
      skillId: skill.id,
      skillName: skill.name,
      amountUsd: cost,
      method: "meter",
      txHash,
      wallet: get().walletAddress,
      sellerId: skill.sellerId,
      ts: Date.now(),
    };

    set((state) => {
      let nextOwned = state.owned.map((o) =>
        o.skillId === skillId
          ? {
              ...o,
              meterCredits: useCredits
                ? Math.max(0, o.meterCredits - 1)
                : o.meterCredits,
              invocations: o.invocations + 1,
              totalSpent: +(o.totalSpent + cost).toFixed(4),
            }
          : o,
      );
      if (!ownedItem && skill.pricingModel === "metered") {
        nextOwned = [
          ...nextOwned,
          {
            skillId,
            unlockedAt: Date.now(),
            method: "x402" as const,
            txHash,
            meterCredits: 0,
            totalSpent: cost,
            invocations: 1,
          },
        ];
      }
      return {
        ledger: [event, ...state.ledger].slice(0, 80),
        skills: bumpSkillStats(state.skills, skillId, "meter", cost),
        walletBalance: useCredits
          ? state.walletBalance
          : +(state.walletBalance - cost).toFixed(4),
        owned: nextOwned,
        lastMeter: {
          ok: true,
          skillId,
          costUsd: cost,
          output,
          txHash,
          ts: Date.now(),
        },
      };
    });

    return get().lastMeter!;
  },

  addMeterCredits: (skillId, credits) => {
    const ownedItem = get().getOwned(skillId);
    const skill = get().getSkill(skillId);
    if (!skill) return;
    const cost = credits * (skill.meterPriceUsd ?? 0.01);
    if (get().walletBalance < cost) return;
    if (ownedItem) {
      set((s) => ({
        walletBalance: +(s.walletBalance - cost).toFixed(4),
        owned: s.owned.map((o) =>
          o.skillId === skillId
            ? {
                ...o,
                meterCredits: o.meterCredits + credits,
                totalSpent: +(o.totalSpent + cost).toFixed(4),
              }
            : o,
        ),
      }));
    } else {
      set((s) => ({
        walletBalance: +(s.walletBalance - cost).toFixed(4),
        owned: [
          ...s.owned,
          {
            skillId,
            unlockedAt: Date.now(),
            method: "x402",
            txHash: randomHex(64),
            meterCredits: credits,
            totalSpent: cost,
            invocations: 0,
          },
        ],
      }));
    }
  },

  publishListing: ({ title, summary, priceUsd, seller }) => {
    const listing: OpenListing = {
      id: `om-${Date.now()}`,
      title: title.trim() || "Untitled listing",
      seller: seller.trim() || "you",
      priceUsd: Math.max(0.05, priceUsd),
      summary: summary.trim() || "Open market listing",
      status: "listed",
      feePct: 15,
      createdAt: Date.now(),
    };
    set((s) => ({ openListings: [listing, ...s.openListings] }));
    return listing;
  },

  buyOpenListing: (id) => {
    const listing = get().openListings.find((l) => l.id === id);
    if (!listing || listing.status !== "listed") return false;
    if (get().walletBalance < listing.priceUsd) return false;
    const txHash = randomHex(64);
    set((s) => ({
      walletBalance: +(s.walletBalance - listing.priceUsd).toFixed(4),
      openListings: s.openListings.map((l) =>
        l.id === id ? { ...l, status: "escrowed" as const } : l,
      ),
      ledger: [
        {
          id: `evt-om-${Date.now()}`,
          type: "unlock" as const,
          skillId: listing.id,
          skillName: listing.title,
          amountUsd: listing.priceUsd,
          method: "x402" as const,
          txHash,
          wallet: s.walletAddress,
          sellerId: "s-open",
          ts: Date.now(),
        },
        ...s.ledger,
      ].slice(0, 80),
    }));
    return true;
  },

  confirmDelivery: (id) => {
    set((s) => ({
      openListings: s.openListings.map((l) =>
        l.id === id && (l.status === "escrowed" || l.status === "listed")
          ? { ...l, status: "delivered" as const }
          : l,
      ),
    }));
  },

  buyTrack: (trackId) => {
    const track = MUSIC_TRACKS.find((t) => t.id === trackId);
    if (!track) return false;
    if (get().purchasedTracks.includes(trackId)) return true;
    if (get().walletBalance < track.priceUsd) return false;
    const txHash = randomHex(64);
    set((s) => ({
      walletBalance: +(s.walletBalance - track.priceUsd).toFixed(4),
      purchasedTracks: [...s.purchasedTracks, trackId],
      ledger: [
        {
          id: `evt-music-${Date.now()}`,
          type: "unlock" as const,
          skillId: trackId,
          skillName: track.title,
          amountUsd: track.priceUsd,
          method: "x402" as const,
          txHash,
          wallet: s.walletAddress,
          sellerId: "s-music",
          ts: Date.now(),
        },
        ...s.ledger,
      ].slice(0, 80),
    }));
    return true;
  },

  setStreaming: (trackId) => set({ streamingTrackId: trackId }),

  buyMerch: (merchId, priceUsd) => {
    if (get().purchasedMerch.includes(merchId)) return true;
    if (get().walletBalance < priceUsd) return false;
    set((s) => ({
      walletBalance: +(s.walletBalance - priceUsd).toFixed(4),
      purchasedMerch: [...s.purchasedMerch, merchId],
    }));
    return true;
  },

  togglePulse: () => set((s) => ({ livePulse: !s.livePulse })),

  tickLiveEvent: () => {
    if (!get().livePulse) return;
    const skills = get().skills;
    const skill = skills[Math.floor(Math.random() * skills.length)];
    const isMeter = skill.pricingModel !== "unlock" && Math.random() > 0.4;
    const amount = isMeter
      ? skill.meterPriceUsd ?? 0.01
      : skill.priceUsd || 0.05;
    const event: LedgerEvent = {
      id: `evt-auto-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: isMeter ? "meter" : Math.random() > 0.75 ? "fiat_bridge" : "unlock",
      skillId: skill.id,
      skillName: skill.name,
      amountUsd: amount,
      method: isMeter ? "meter" : Math.random() > 0.75 ? "fiat" : "x402",
      txHash: randomHex(64),
      wallet: `0x${Math.floor(Math.random() * 0xffff)
        .toString(16)
        .padStart(4, "0")}…${Math.floor(Math.random() * 0xffff)
        .toString(16)
        .padStart(4, "0")}`,
      sellerId: skill.sellerId,
      ts: Date.now(),
    };
    set((s) => ({
      ledger: [event, ...s.ledger].slice(0, 80),
      skills: bumpSkillStats(s.skills, skill.id, isMeter ? "meter" : "unlock", amount),
    }));
  },
}));
