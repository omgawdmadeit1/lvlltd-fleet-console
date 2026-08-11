export type PricingModel = "unlock" | "metered" | "hybrid";

export type Skill = {
  id: string;
  name: string;
  category: string;
  summary: string;
  priceUsd: number;
  pricingModel: PricingModel;
  meterPriceUsd?: number;
  meterUnit?: string;
  depth: "deep" | "standard" | "outline";
  sellerId: string;
  sellerName: string;
  unlocks: number;
  invocations: number;
  revenueUsd: number;
  reputation: number;
  tags: string[];
  outline: string;
  sample: string;
};

export type Seller = {
  id: string;
  name: string;
  handle: string;
  settles: number;
  volumeUsd: number;
  reputation: number;
  skills: number;
  verified: boolean;
};

export type LedgerEvent = {
  id: string;
  type: "unlock" | "meter" | "fiat_bridge" | "recover";
  skillId: string;
  skillName: string;
  amountUsd: number;
  method: "x402" | "fiat" | "meter";
  txHash: string;
  wallet: string;
  sellerId: string;
  ts: number;
};

export type OwnedSkill = {
  skillId: string;
  unlockedAt: number;
  method: "x402" | "fiat";
  txHash: string;
  meterCredits: number;
  totalSpent: number;
  invocations: number;
};

export const SELLERS: Seller[] = [
  {
    id: "s-lvl",
    name: "LVL Labs",
    handle: "lvllabs",
    settles: 128,
    volumeUsd: 842.4,
    reputation: 98,
    skills: 42,
    verified: true,
  },
  {
    id: "s-forge",
    name: "Forge Works",
    handle: "forgeworks",
    settles: 64,
    volumeUsd: 410.2,
    reputation: 91,
    skills: 18,
    verified: true,
  },
  {
    id: "s-orbit",
    name: "Orbit Agents",
    handle: "orbit",
    settles: 31,
    volumeUsd: 198.5,
    reputation: 86,
    skills: 9,
    verified: false,
  },
  {
    id: "s-north",
    name: "Northline",
    handle: "northline",
    settles: 19,
    volumeUsd: 96.0,
    reputation: 79,
    skills: 6,
    verified: true,
  },
  {
    id: "s-delta",
    name: "Delta Packs",
    handle: "delta",
    settles: 8,
    volumeUsd: 41.7,
    reputation: 72,
    skills: 4,
    verified: false,
  },
];

export const SKILLS: Skill[] = [
  {
    id: "agent-memory",
    name: "Agent Memory",
    category: "Memory",
    summary:
      "Wallet-scoped key-value memory. remember / recall / list / forget metered per call on Base USDC.",
    priceUsd: 0,
    pricingModel: "metered",
    meterPriceUsd: 0.002,
    meterUnit: "call",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 214,
    invocations: 14820,
    revenueUsd: 29.64,
    reputation: 97,
    tags: ["memory", "x402", "metered", "agent-ops"],
    outline:
      "Persistent memory API for agents. Free to unlock; pay $0.002 USDC per remember/recall. No subscription. Best-effort durability scoped to buyer wallet.",
    sample:
      "POST /meter/agent-memory { op: 'remember', key: 'goal', value: 'ship feature 1' } → { ok: true, cost: 0.002 }",
  },
  {
    id: "deep-research-synthesizer",
    name: "Deep Research Synthesizer",
    category: "Research",
    summary:
      "Multi-hop research across sources with citation-backed briefs that separate fact, inference, and open questions.",
    priceUsd: 9.99,
    pricingModel: "hybrid",
    meterPriceUsd: 0.05,
    meterUnit: "brief",
    depth: "deep",
    sellerId: "s-forge",
    sellerName: "Forge Works",
    unlocks: 48,
    invocations: 612,
    revenueUsd: 510.12,
    reputation: 94,
    tags: ["research", "hybrid", "citations"],
    outline:
      "Unlock once ($9.99), then run briefs at $0.05 each. Outputs structured evidence packs with provenance links.",
    sample:
      "Input: 'competitive landscape for agent marketplaces 2026' → 4-section brief with 12 sources scored by reliability.",
  },
  {
    id: "agent-goal-decomposition",
    name: "Agent Goal Decomposition",
    category: "Agent Ops",
    summary:
      "Break high-level goals into atomic tasks with owners, dependencies, done_when criteria, and auditor gates.",
    priceUsd: 5.99,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 72,
    invocations: 0,
    revenueUsd: 431.28,
    reputation: 96,
    tags: ["orchestration", "planning", "unlock"],
    outline:
      "One-time unlock returns sealed SKILL.md pack. Hierarchical DAG output with kill criteria and Super Alignment hooks.",
    sample:
      "goal: 'launch agent marketplace MVP' → 3 phases, 14 atomic tasks, dependency edges, success metrics.",
  },
  {
    id: "web-crawler-intelligence",
    name: "Web Crawler Intelligence",
    category: "Research",
    summary:
      "Design crawls that respect robots/rate limits and produce audit-ready crawl intelligence packs.",
    priceUsd: 7.99,
    pricingModel: "unlock",
    depth: "standard",
    sellerId: "s-orbit",
    sellerName: "Orbit Agents",
    unlocks: 33,
    invocations: 0,
    revenueUsd: 263.67,
    reputation: 88,
    tags: ["crawler", "research"],
    outline:
      "Sealed pack for crawl planning, field extraction schemas, and compliance checklists.",
    sample: "robots-aware plan for 50 URLs with exponential backoff and field map.",
  },
  {
    id: "x402-merchant-os",
    name: "x402 Merchant Operating System",
    category: "Commerce",
    summary:
      "End-to-end OS for running an x402 skill market: catalog, proof, disputes, and growth loops.",
    priceUsd: 39.0,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 12,
    invocations: 0,
    revenueUsd: 468.0,
    reputation: 99,
    tags: ["commerce", "x402", "ops"],
    outline:
      "Premium pack covering payment challenges, proof ledgers, recover flows, seller reputation, and growth playbooks.",
    sample: "Includes middleware sketch + ledger schema + dispute SOP.",
  },
  {
    id: "structured-data-extractor",
    name: "Structured Data Extractor",
    category: "Research",
    summary:
      "Turn PDFs, HTML, and free text into schema-validated records with field-level confidence.",
    priceUsd: 6.99,
    pricingModel: "hybrid",
    meterPriceUsd: 0.03,
    meterUnit: "document",
    depth: "standard",
    sellerId: "s-north",
    sellerName: "Northline",
    unlocks: 41,
    invocations: 890,
    revenueUsd: 313.29,
    reputation: 90,
    tags: ["extract", "hybrid", "schema"],
    outline:
      "Unlock pack + metered extraction jobs. Zod/JSON Schema validation with provenance.",
    sample: "PDF invoice → { vendor, total, line_items[], confidence }",
  },
  {
    id: "competitive-intelligence-pack",
    name: "Competitive Intelligence Pack",
    category: "Research",
    summary:
      "Evidence-linked feature tables, pricing notes, positioning maps, and gap matrices.",
    priceUsd: 8.49,
    pricingModel: "unlock",
    depth: "standard",
    sellerId: "s-forge",
    sellerName: "Forge Works",
    unlocks: 27,
    invocations: 0,
    revenueUsd: 229.23,
    reputation: 87,
    tags: ["competitive", "strategy"],
    outline: "Sealed research framework for structured competitor analysis.",
    sample: "Matrix: features × competitors with source footnotes.",
  },
  {
    id: "agent-credential-vault",
    name: "Agent Credential Vault Pattern",
    category: "Agent Ops",
    summary:
      "Least-privilege secret storage and rotation for agents holding API keys and wallets.",
    priceUsd: 12.0,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-delta",
    sellerName: "Delta Packs",
    unlocks: 15,
    invocations: 0,
    revenueUsd: 180.0,
    reputation: 84,
    tags: ["security", "secrets"],
    outline:
      "Architecture pack for scoped credentials, rotation schedules, and audit trails.",
    sample: "Vault interface: put/get/rotate with TTL and agent role binding.",
  },
  {
    id: "cold-start-catalog-bootstrapper",
    name: "Cold-Start Catalog Bootstrapper",
    category: "Growth",
    summary:
      "Launch play for a marketplace with zero sales history and empty social proof.",
    priceUsd: 7.99,
    pricingModel: "unlock",
    depth: "standard",
    sellerId: "s-orbit",
    sellerName: "Orbit Agents",
    unlocks: 22,
    invocations: 0,
    revenueUsd: 175.78,
    reputation: 82,
    tags: ["growth", "cold-start"],
    outline:
      "Tactics for honest low-volume markets: canary skills, proof ledgers, reputation bootstrap.",
    sample: "30-day playbook with canary price ladder and signal surfaces.",
  },
  {
    id: "runtime-invoke-gateway",
    name: "Runtime Invoke Gateway",
    category: "Agent Ops",
    summary:
      "x402 metered invocation gateway for sealed skills — pay per successful run, not just download.",
    priceUsd: 4.99,
    pricingModel: "hybrid",
    meterPriceUsd: 0.01,
    meterUnit: "invoke",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 56,
    invocations: 4200,
    revenueUsd: 321.44,
    reputation: 95,
    tags: ["runtime", "metered", "gateway"],
    outline:
      "Unlock gateway client once; each successful invoke settles $0.01 USDC. Returns receipt + output payload.",
    sample:
      "invoke(skillId, input) → { receipt, output, costUsd: 0.01, txHash }",
  },
  {
    id: "agent-x402-first-buy",
    name: "Agent x402 First Buy",
    category: "Commerce",
    summary:
      "Cheapest live ESP canary — free eval → $0.05 settle → public prove. Proves rails without inflated GMV.",
    priceUsd: 0.05,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 1,
    invocations: 0,
    revenueUsd: 0.05,
    reputation: 100,
    tags: ["canary", "x402", "esp", "first-unlock"],
    outline:
      "Canary skill for agents and humans. Free outline, $0.05 USDC on Base, sealed pack after confirmed tx. Idempotent re-download with same payment.",
    sample:
      "GET /api/esp?skill=agent-x402-first-buy&phase=evaluate → free\nGET /api/pay?skill=agent-x402-first-buy → 402\nPOST X-PAYMENT {txHash, skill} → sealed pack",
  },
  {
    id: "aie-premium-access-token",
    name: "Premium Access Token Agent",
    category: "Agent Ops",
    summary: "Issue and verify short-lived premium access tokens for agent workflows.",
    priceUsd: 0.99,
    pricingModel: "unlock",
    depth: "standard",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 1,
    invocations: 0,
    revenueUsd: 0.99,
    reputation: 93,
    tags: ["aie", "tokens", "x402"],
    outline: "One-time unlock for token mint/verify recipes. Confirmed on public proof ledger.",
    sample: "mint({ scope, ttl }) → { token, exp }; verify(token) → claims",
  },
  {
    id: "esp-outcome-judge",
    name: "ESP Outcome Judge",
    category: "Trust",
    summary:
      "Judge whether a sealed delivery meets stated success criteria — pass/fail with evidence pointers.",
    priceUsd: 0.25,
    pricingModel: "unlock",
    depth: "outline",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 0,
    invocations: 0,
    revenueUsd: 0,
    reputation: 90,
    tags: ["esp", "judge", "evaluator"],
    outline: "Free eval rubric first. Quality from public proof ledger only — null until confirmed sales.",
    sample: "judge({ criteria[], artifacts[] }) → { pass, evidence[] }",
  },
  {
    id: "esp-claim-verifier",
    name: "ESP Claim Verifier",
    category: "Trust",
    summary:
      "Verify factual claims against cited sources and public proof refs. Reject invented metrics.",
    priceUsd: 0.15,
    pricingModel: "unlock",
    depth: "outline",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 0,
    invocations: 0,
    revenueUsd: 0,
    reputation: 91,
    tags: ["esp", "verifier", "anti-hallucination"],
    outline: "Anti-hallucination verifier for agent claims. Free outline before settle.",
    sample: "verify({ claim, sources[] }) → { ok, conflicts[] }",
  },
  {
    id: "esp-delivery-critic",
    name: "ESP Delivery Critic",
    category: "Trust",
    summary:
      "Critique sealed pack deliveries for completeness, installability, and decision utility.",
    priceUsd: 0.35,
    pricingModel: "unlock",
    depth: "outline",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 0,
    invocations: 0,
    revenueUsd: 0,
    reputation: 89,
    tags: ["esp", "critic", "quality"],
    outline: "Free sample rubric before settle. Scores completeness and install paths.",
    sample: "critique(pack) → { score, gaps[], install_ok }",
  },
  {
    id: "research-verification-gate",
    name: "Research Verification Gate",
    category: "Research",
    summary:
      "Verify research briefs before they ship: citation existence, quote fidelity, conflict flags.",
    priceUsd: 7.49,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-forge",
    sellerName: "Forge Works",
    unlocks: 9,
    invocations: 0,
    revenueUsd: 67.41,
    reputation: 88,
    tags: ["research", "verify", "citations"],
    outline: "Pre-ship verification gate for research briefs with confidence thresholds.",
    sample: "gate(brief) → { pass, quote_fidelity, conflicts[] }",
  },
  {
    id: "product-launch-checklist",
    name: "Product Launch Checklist",
    category: "Launch",
    summary:
      "Execute launches with owner matrices, claim scrub, pay-path smoke, go/no-go gates.",
    priceUsd: 6.99,
    pricingModel: "unlock",
    depth: "standard",
    sellerId: "s-orbit",
    sellerName: "Orbit Agents",
    unlocks: 14,
    invocations: 0,
    revenueUsd: 97.86,
    reputation: 85,
    tags: ["launch", "checklist", "gtm"],
    outline: "Launch SOP with rollback plans and honesty gates on claims.",
    sample: "checklist({ product }) → { owners[], go_no_go, risks[] }",
  },
  {
    id: "go-to-market-composer",
    name: "Go-To-Market Composer",
    category: "Launch",
    summary:
      "Compose practical GTM plans: ICP, messaging, channel mix, pricing narrative without hype inflation.",
    priceUsd: 8.99,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-north",
    sellerName: "Northline",
    unlocks: 11,
    invocations: 0,
    revenueUsd: 98.89,
    reputation: 86,
    tags: ["gtm", "launch", "messaging"],
    outline: "Structured GTM pack with sequenced launch plays.",
    sample: "compose({ product, icp }) → { messaging, channels[], plays[] }",
  },
  {
    id: "agent-onboarding-protocol",
    name: "Agent Onboarding Protocol",
    category: "Onboarding",
    summary:
      "Provision agents with identity, tool scopes, budgets, memory boundaries before production traffic.",
    priceUsd: 6.99,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 18,
    invocations: 0,
    revenueUsd: 125.82,
    reputation: 94,
    tags: ["onboarding", "identity", "scopes"],
    outline: "Pre-prod agent provisioning with Super Alignment contracts.",
    sample: "onboard({ agent }) → { scopes, budget, memory_boundary }",
  },
  {
    id: "code-security-auditor",
    name: "Code Security Auditor",
    category: "Coding",
    summary:
      "Security-focused code audit: secrets, injection, authz gaps, unsafe defaults — severity-ranked findings.",
    priceUsd: 8.49,
    pricingModel: "hybrid",
    meterPriceUsd: 0.08,
    meterUnit: "repo",
    depth: "deep",
    sellerId: "s-delta",
    sellerName: "Delta Packs",
    unlocks: 7,
    invocations: 42,
    revenueUsd: 62.79,
    reputation: 87,
    tags: ["security", "audit", "coding"],
    outline: "Unlock auditor pack; meter per-repo scans. No exploit payloads.",
    sample: "audit(repo) → { findings[], severity_counts }",
  },
  {
    id: "long-term-memory-weaver",
    name: "Long-Term Memory Weaver",
    category: "Memory",
    summary:
      "Extract facts and decisions, attach provenance, link entities, and recall with citations.",
    priceUsd: 8.99,
    pricingModel: "hybrid",
    meterPriceUsd: 0.02,
    meterUnit: "weave",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 6,
    invocations: 210,
    revenueUsd: 58.14,
    reputation: 92,
    tags: ["memory", "provenance", "hybrid"],
    outline: "Production long-term memory weaving so agents stop inventing history.",
    sample: "weave({ events[] }) → { facts[], entities[], citations[] }",
  },
  {
    id: "tesla-trek-coordinator",
    name: "Tesla Trek Coordinator",
    category: "Travel",
    summary:
      "Coordinate multi-stop travel plans with charge routing and time budgets for EV road trips.",
    priceUsd: 5.49,
    pricingModel: "unlock",
    depth: "standard",
    sellerId: "s-forge",
    sellerName: "Forge Works",
    unlocks: 5,
    invocations: 0,
    revenueUsd: 27.45,
    reputation: 83,
    tags: ["travel", "ev", "sister"],
    outline: "Sister product skill for Tesla Trek travel coordination.",
    sample: "plan({ origin, dest, vehicle }) → { stops[], charge_min }",
  },
  {
    id: "lvl-agent-revenue-os-pack",
    name: "LVL Agent Revenue OS Pack",
    category: "Commerce",
    summary:
      "Flagship digital good: merchant OS for agent skill markets, proof rails, and growth loops.",
    priceUsd: 49,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 3,
    invocations: 0,
    revenueUsd: 147,
    reputation: 99,
    tags: ["flagship", "goods", "ops", "x402"],
    outline: "Enterprise-grade sealed pack for running agent commerce honestly.",
    sample: "Includes middleware sketch, ledger schema, canary ladder, dispute SOP.",
  },
  {
    id: "brain-computer-interface-patterns",
    name: "Brain Computer Interface Patterns",
    category: "Neurotech",
    summary:
      "Catalog BCI system patterns for acquisition, decoding, UX feedback, and safety boundaries — research/education only.",
    priceUsd: 9.99,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-forge",
    sellerName: "Forge Works",
    unlocks: 2,
    invocations: 0,
    revenueUsd: 19.98,
    reputation: 84,
    tags: ["neurotech", "bci", "research"],
    outline: "BCI patterns pack. Not clinical device advice.",
    sample: "pattern_map({ modality }) → { stages[], safety_bounds[] }",
  },
  {
    id: "ethical-neurotech-guardrails",
    name: "Ethical Neurotech Guardrails",
    category: "Neurotech",
    summary:
      "Mandatory ethical guardrails: consent, data minimization, dual-use review, non-medical claim scrub.",
    priceUsd: 8.99,
    pricingModel: "unlock",
    depth: "deep",
    sellerId: "s-lvl",
    sellerName: "LVL Labs",
    unlocks: 4,
    invocations: 0,
    revenueUsd: 35.96,
    reputation: 95,
    tags: ["neurotech", "ethics", "guardrails"],
    outline: "Ethical checklist for neurotech work.",
    sample: "guardrails(plan) → { ok, flags[], required_consents[] }",
  },
];

/** Deterministic seed so SSR/client match. */
export function seedLedger(): LedgerEvent[] {
  const base = 1_723_000_000_000;
  const events: LedgerEvent[] = [];

  for (let i = 0; i < 24; i++) {
    const skill = SKILLS[i % SKILLS.length];
    const isMeter = skill.pricingModel !== "unlock" && i % 3 !== 0;
    const type: LedgerEvent["type"] = isMeter
      ? "meter"
      : i % 7 === 0
        ? "fiat_bridge"
        : "unlock";
    const amount =
      type === "meter" ? skill.meterPriceUsd ?? 0.01 : skill.priceUsd || 0.05;
    const a = ((i + 1) * 7919).toString(16).padStart(8, "0");
    const b = ((i + 3) * 6271).toString(16).padStart(8, "0");
    events.push({
      id: `evt-${i}`,
      type,
      skillId: skill.id,
      skillName: skill.name,
      amountUsd: amount,
      method: type === "fiat_bridge" ? "fiat" : type === "meter" ? "meter" : "x402",
      txHash: `0x${a}${b}${a}${b}`,
      wallet: `0x${(0x1000 + i * 37).toString(16)}…${(0x9000 + i * 11).toString(16).slice(0, 4)}`,
      sellerId: skill.sellerId,
      ts: base - i * 1000 * 60 * (3 + (i % 5)),
    });
  }
  return events.sort((a, b) => b.ts - a.ts);
}
