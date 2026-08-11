/** Live apex helpers — CORS is open on lvlltd.com agent APIs. */

export type LiveProofSummary = {
  unlock_count: number;
  volume_usdc: number;
  unique_skills: number;
  updated_at: string | null;
  recent: {
    skill_id: string;
    price_usd: number;
    txHash: string;
    confirmed_at: string;
    explorer: string;
  }[];
};

export async function fetchLiveProof(): Promise<LiveProofSummary | null> {
  try {
    const res = await fetch("https://lvlltd.com/api/proof", {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const body = (await res.json()) as {
      proof?: {
        activity?: {
          unlock_count?: number;
          volume_usdc?: number;
          unique_skills?: number;
          updated_at?: string;
        };
        confirmed?: {
          unlock_count?: number;
          volume_usdc?: number;
          unique_skills?: number;
          updated_at?: string;
        };
        recent_unlocks?: {
          skill_id: string;
          price_usd: number;
          txHash: string;
          confirmed_at: string;
          explorer: string;
        }[];
      };
    };
    const p = body.proof;
    if (!p) return null;
    const a = p.confirmed ?? p.activity;
    return {
      unlock_count: a?.unlock_count ?? 0,
      volume_usdc: a?.volume_usdc ?? 0,
      unique_skills: a?.unique_skills ?? 0,
      updated_at: a?.updated_at ?? null,
      recent: p.recent_unlocks ?? [],
    };
  } catch {
    return null;
  }
}
