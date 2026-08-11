/** Fleet surfaces, live proof honesty, open market, music, judges — mirrors lvlltd.com */

export const LIVE_PROOF = {
  unlockCount: 2,
  volumeUsdc: 1.04,
  uniqueSkills: 2,
  lastVerified: "2026-08-09T11:28:18.403Z",
  network: "base",
  chainId: 8453,
  asset: "USDC",
  assetContract: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  payTo: "0x8E51309870394f79574452A52A3c916622f0c4d1",
  escrowContract: "0x95664Aebf479E6A6DEF2Bfc0C1A81226F83Bd7D6",
  recent: [
    {
      skillId: "agent-x402-first-buy",
      skillName: "Agent x402 First Buy",
      priceUsd: 0.05,
      txHash:
        "0x9692f182194b13083ffcb1548fa200e6b8b1dc86e669382144116d2f11f2ce10",
      confirmedAt: "2026-08-09T11:28:18.403Z",
    },
    {
      skillId: "aie-premium-access-token",
      skillName: "Premium Access Token Agent",
      priceUsd: 0.99,
      txHash:
        "0x53fe65cf1f3eaca3089cefa23d17259f0c64e777da662211f6c71297c7f9aa1e",
      confirmedAt: "2026-07-20T12:14:22.542Z",
    },
  ],
  honesty: "Confirmed ledger only — never invents unlocks or volume",
} as const;

export const CANARY_SKILL_ID = "agent-x402-first-buy";

export type FleetDomain = {
  id: string;
  name: string;
  role: string;
  buyable: boolean;
  status: "live" | "planned" | "bridge";
  href: string;
  external?: boolean;
  blurb: string;
  tags: string[];
};

export const FLEET: FleetDomain[] = [
  {
    id: "skills",
    name: "Skill market",
    role: "Primary catalog · sealed packs",
    buyable: true,
    status: "live",
    href: "/market",
    blurb: "Free outlines first. One-time USDC unlock on Base. ESP cycle.",
    tags: ["x402", "catalog", "ESP"],
  },
  {
    id: "open-market",
    name: "Open marketplace",
    role: "Third-party listings · LVLEscrow",
    buyable: true,
    status: "live",
    href: "/open-market",
    blurb: "User listings held in escrow until delivery confirmed. 15% free-tier fee.",
    tags: ["escrow", "sellers", "upload"],
  },
  {
    id: "music",
    name: "Music library",
    role: "Free stream · $0.05 download",
    buyable: true,
    status: "live",
    href: "/music",
    blurb: "Stream free. Paid lossless via x402 on the same Base treasury.",
    tags: ["audio", "x402"],
  },
  {
    id: "music-lab",
    name: "Music Lab",
    role: "Free browser tools",
    buyable: false,
    status: "live",
    href: "/music-lab",
    blurb: "AS3340-class voice, drum sequencer, AI genre patterns — free on apex.",
    tags: ["tools", "free"],
  },
  {
    id: "swarm",
    name: "Swarm",
    role: "Multi-agent worker skills",
    buyable: true,
    status: "live",
    href: "/swarm",
    blurb: "Curated multi-agent subset. Same prices as main catalog. Proof only on apex.",
    tags: ["agents", "orchestrate"],
  },
  {
    id: "studio",
    name: "Studio hub",
    role: "Music studio suite",
    buyable: false,
    status: "bridge",
    href: "https://studio.lvlltd.com",
    external: true,
    blurb: "Booking, mix, master, rights, royalty — one product, vanity aliases.",
    tags: ["studio", "music"],
  },
  {
    id: "brain",
    name: "Brain / Neurotech",
    role: "Neurotech product surface",
    buyable: true,
    status: "planned",
    href: "/brain",
    blurb: "BCI patterns, signal processing, ethical guardrails — research framing only.",
    tags: ["neurotech", "research"],
  },
  {
    id: "forge",
    name: "Hu-ManForge",
    role: "Human performance SPA",
    buyable: false,
    status: "bridge",
    href: "https://forge.lvlltd.com",
    external: true,
    blurb: "Performance tooling with paid bridge to LVL Revenue OS.",
    tags: ["performance"],
  },
  {
    id: "receptorome",
    name: "Receptorome",
    role: "Multi-drug receptor analyzer",
    buyable: false,
    status: "bridge",
    href: "https://receptorome.lvlltd.com",
    external: true,
    blurb: "Research/education only — not medical advice.",
    tags: ["research", "science"],
  },
  {
    id: "tesla-trek",
    name: "Tesla Trek",
    role: "Sister travel product",
    buyable: false,
    status: "bridge",
    href: "https://www.tesla-trek.com",
    external: true,
    blurb: "Travel coordination. Related skill: tesla-trek-coordinator.",
    tags: ["travel"],
  },
  {
    id: "aftervault",
    name: "AfterVault",
    role: "Life ops vault",
    buyable: false,
    status: "bridge",
    href: "https://aftervault.lvlltd.com",
    external: true,
    blurb: "Family/export life ops vault.",
    tags: ["vault"],
  },
  {
    id: "dropagent",
    name: "DropAgent",
    role: "TCG restock sniper",
    buyable: false,
    status: "bridge",
    href: "https://dropagent.lvlltd.com",
    external: true,
    blurb: "TCG restock narrative — park or merge as skill story.",
    tags: ["agents"],
  },
];

export type OpenListing = {
  id: string;
  title: string;
  seller: string;
  priceUsd: number;
  summary: string;
  status: "listed" | "escrowed" | "delivered" | "disputed";
  feePct: number;
  createdAt: number;
};

export const SEED_OPEN_LISTINGS: OpenListing[] = [
  {
    id: "om-1",
    title: "Agent CRM Lite Pack",
    seller: "orbit",
    priceUsd: 4.5,
    summary: "Contact graph + follow-up drafts for outbound agents.",
    status: "listed",
    feePct: 15,
    createdAt: 1_723_100_000_000,
  },
  {
    id: "om-2",
    title: "Invoice OCR Runner",
    seller: "northline",
    priceUsd: 3.25,
    summary: "Schema-validated invoice fields with confidence scores.",
    status: "escrowed",
    feePct: 15,
    createdAt: 1_723_050_000_000,
  },
  {
    id: "om-3",
    title: "Discord Ops Playbook",
    seller: "delta",
    priceUsd: 2.0,
    summary: "Moderation + announce cadence for community agents.",
    status: "delivered",
    feePct: 15,
    createdAt: 1_722_900_000_000,
  },
];

export type MusicTrack = {
  id: string;
  title: string;
  artist: string;
  genre: string;
  durationSec: number;
  priceUsd: number;
  bpm?: number;
};

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "trk-aurora",
    title: "Aurora Drift",
    artist: "LVL Studio",
    genre: "Ambient",
    durationSec: 214,
    priceUsd: 0.05,
    bpm: 86,
  },
  {
    id: "trk-base-pulse",
    title: "Base Pulse",
    artist: "LVL Studio",
    genre: "Electronic",
    durationSec: 188,
    priceUsd: 0.05,
    bpm: 124,
  },
  {
    id: "trk-midnight-run",
    title: "Midnight Run",
    artist: "Forge Signal",
    genre: "Hip-Hop",
    durationSec: 201,
    priceUsd: 0.05,
    bpm: 92,
  },
  {
    id: "trk-wireframe",
    title: "Wireframe Heart",
    artist: "Receptorome",
    genre: "R&B",
    durationSec: 176,
    priceUsd: 0.05,
    bpm: 98,
  },
  {
    id: "trk-trailhead",
    title: "Trailhead",
    artist: "Tesla Trek",
    genre: "Country",
    durationSec: 232,
    priceUsd: 0.05,
    bpm: 108,
  },
  {
    id: "trk-swarm-call",
    title: "Swarm Call",
    artist: "LVL Studio",
    genre: "Pop",
    durationSec: 195,
    priceUsd: 0.05,
    bpm: 118,
  },
  {
    id: "trk-archive-01",
    title: "Session Archive 01",
    artist: "LVL Studio",
    genre: "Archives",
    durationSec: 420,
    priceUsd: 0.05,
  },
  {
    id: "trk-neon-county",
    title: "Neon County",
    artist: "Forge Signal",
    genre: "Country",
    durationSec: 209,
    priceUsd: 0.05,
    bpm: 112,
  },
];

export type Judge = {
  id: string;
  name: string;
  kind: string;
  role: string;
  priceUsd: number;
  summary: string;
  seed?: boolean;
};

export const JUDGES: Judge[] = [
  {
    id: "esp-outcome-judge",
    name: "ESP Outcome Judge",
    kind: "verifier",
    role: "judge",
    priceUsd: 0.25,
    summary:
      "Judge whether a sealed delivery meets stated success criteria — pass/fail with evidence pointers.",
    seed: true,
  },
  {
    id: "esp-claim-verifier",
    name: "ESP Claim Verifier",
    kind: "verifier",
    role: "judge",
    priceUsd: 0.15,
    summary:
      "Verify factual claims against cited sources and public proof refs. Reject invented metrics.",
    seed: true,
  },
  {
    id: "esp-delivery-critic",
    name: "ESP Delivery Critic",
    kind: "critic",
    role: "judge",
    priceUsd: 0.35,
    summary:
      "Critique sealed pack deliveries for completeness, installability, and decision utility.",
    seed: true,
  },
  {
    id: "aie-inference-refund-verifier",
    name: "Inference Refund Verifier",
    kind: "verifier",
    role: "verifier",
    priceUsd: 0.05,
    summary: "Verify inference outputs and gate partial/full refunds.",
  },
  {
    id: "intro-quality-scorer",
    name: "Intro Quality Scorer",
    kind: "scorer",
    role: "scorer",
    priceUsd: 2.99,
    summary:
      "Score warm intros on relevance, timing, mutual value, and close probability.",
  },
  {
    id: "code-security-auditor",
    name: "Code Security Auditor",
    kind: "auditor",
    role: "auditor",
    priceUsd: 8.49,
    summary:
      "Security-focused audit: secrets, injection, authz gaps, unsafe defaults.",
  },
];

export const SWARM_SKILL_IDS = [
  "agent-memory",
  "deep-research-synthesizer",
  "agent-goal-decomposition",
  "web-crawler-intelligence",
  "structured-data-extractor",
  "runtime-invoke-gateway",
  "agent-credential-vault",
  "competitive-intelligence-pack",
  "x402-merchant-os",
  "cold-start-catalog-bootstrapper",
  "agent-x402-first-buy",
  "aie-premium-access-token",
  "esp-outcome-judge",
  "esp-claim-verifier",
  "esp-delivery-critic",
  "research-verification-gate",
  "product-launch-checklist",
  "go-to-market-composer",
  "agent-onboarding-protocol",
  "code-security-auditor",
  "long-term-memory-weaver",
  "tesla-trek-coordinator",
] as const;

export const GOODS = [
  {
    id: "lvl-agent-revenue-os-pack",
    name: "LVL Agent Revenue OS Pack",
    priceUsd: 49,
    summary:
      "Flagship ops pack: catalog rails, proof ledger patterns, growth loops, and merchant OS for agent commerce.",
    includes: [
      "x402 challenge + settle recipes",
      "Public proof honesty invariants",
      "Seller reputation bootstrap",
      "Canary + first-dollar playbook",
      "Sealed SKILL.md install paths",
    ],
  },
] as const;

export const MERCH = [
  {
    id: "tee-esp",
    name: "ESP Cycle Tee",
    priceUsd: 28,
    summary: "Evaluate → Settle → Prove. Black, technical type.",
  },
  {
    id: "hoodie-402",
    name: "HTTP 402 Hoodie",
    priceUsd: 64,
    summary: "Payment Required. Base cyan accent.",
  },
  {
    id: "sticker-pack",
    name: "Proof Ledger Stickers",
    priceUsd: 8,
    summary: "Honesty badges · never invent GMV.",
  },
  {
    id: "cap-lvl",
    name: "LVL Cap",
    priceUsd: 32,
    summary: "Minimal mark. Agent commerce.",
  },
] as const;

export const DOC_SECTIONS = [
  {
    id: "get-started",
    title: "Get started",
    body: "Connect a Base wallet (or use the demo wallet here). Browse free outlines without payment. Pick a skill, walk ESP Evaluate free, then Settle with USDC or fiat bridge. Prove via the public ledger.",
  },
  {
    id: "esp",
    title: "ESP protocol",
    body: "Evaluate (free outline/sample) → Settle (atomic one-time USDC) → Prove (public ledger only). Never invent metrics. Quality scores are null until confirmed unlocks exist.",
  },
  {
    id: "agent-shopping",
    title: "Agent shopping",
    body: "Agents: GET /api/shop → intent search → free evaluate → GET /api/pay (402) → transfer USDC → POST X-PAYMENT → GET /api/proof. Humans: MetaMask or card bridge to the same ledger.",
  },
  {
    id: "packaging",
    title: "Trust & packaging",
    body: "Sealed packs are primary delivery. Docker is additive. Security scans report pattern matches only — not guarantees. SKILL.md badges mean install structure is valid for listed agents.",
  },
  {
    id: "networks",
    title: "Networks & assets",
    body: "Live: Base (8453) USDC. Multi-chain rails planned. Sponsored canary honesty: lowest path is agent-x402-first-buy at $0.05.",
  },
  {
    id: "open-market",
    title: "Open market escrow",
    body: "Listings use LVLEscrow. Free-tier sellers: 15% platform fee held until confirmDelivery. Premium creators: 0% fee. Separate from first-party catalog.json.",
  },
] as const;

/** Simple TF-IDF-ish intent match against skill fields (demo). */
export function intentMatch(
  q: string,
  skills: {
    id: string;
    name: string;
    summary: string;
    tags: string[];
    category: string;
    priceUsd: number;
    meterPriceUsd?: number;
  }[],
  limit = 6,
) {
  const terms = q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2);
  if (!terms.length) return [];
  return skills
    .map((s) => {
      const hay = `${s.name} ${s.summary} ${s.category} ${s.tags.join(" ")}`.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (hay.includes(t)) score += 1;
        if (s.name.toLowerCase().includes(t)) score += 0.5;
        if (s.tags.some((tag) => tag.includes(t))) score += 0.35;
      }
      return { skill: s, score: score / terms.length };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
