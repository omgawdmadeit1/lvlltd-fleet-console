# LVL LTD Fleet Console

Human + agent commerce console for the [lvlltd.com](https://lvlltd.com) fleet.

## Surfaces

- Skill market · free outlines · x402 / fiat unlock · metered runtime
- ESP (Evaluate → Settle → Prove)
- Live proof ledger honesty (confirmed-only)
- Open market + escrow sell flow
- Music stream/download · Music Lab
- Swarm · Fleet map · Intent search · Judges
- Brain · Goods · Merch · Docs · Activity

## Production rails (canonical)

| Surface | URL |
|---------|-----|
| Apex market | https://lvlltd.com |
| Proof | https://lvlltd.com/api/proof |
| Shop | https://lvlltd.com/api/shop |
| Catalog | https://lvlltd.com/catalog.json |
| Fleet | https://lvlltd.com/fleet.json |
| Pay | https://lvlltd.com/api/pay |

This console is a **demo + ops UI** that mirrors fleet surfaces. Real settlement always goes through apex x402 / Base USDC. Never invent unlock volume — proof ledger only.

## Stack

React 19 · TanStack Start · Vite · Tailwind v4 · zustand

## Develop

```bash
npm install
npm run dev      # 0.0.0.0:8080
npm run build
npm run typecheck
```

## Deploy

Vercel (Nitro preset) — team `tesla-trek`, project `lvlltd-fleet-console`.

Custom domain (recommended, sister SPA pattern):

```
console.lvlltd.com  CNAME → cname.vercel-dns.com
```

Then add `console.lvlltd.com` on the Vercel project and register it in apex `fleet.json` under markets.

## Integration into monorepo

See `INTEGRATION.md` for wiring into `omgawdmadeit1/lvlltd-agent-marketplace` and Cloudflare apex.

## Honesty

Confirmed unlocks only from https://lvlltd.com/api/proof. Demo wallet / pulse feed are local simulation and must never be summed into GMV.

## License

Private — LVL LTD CO
