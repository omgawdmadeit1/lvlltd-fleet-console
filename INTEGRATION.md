# Integrate Fleet Console into lvlltd.com

## Why sister SPA (not replace apex)

`lvlltd.com` apex is the Cloudflare Worker + static catalog + x402 pay rails
(`lvlltd-agent-marketplace`). This console is the interactive human UI for the
same fleet. Same pattern as:

- forge.lvlltd.com
- receptorome.lvlltd.com
- music.lvlltd.com (music domain)
- studio.lvlltd.com

## Ship checklist

1. Deploy this repo to Vercel production (`lvlltd-fleet-console`).
2. DNS: `console.lvlltd.com` → Vercel (CNAME).
3. Apex fleet.json — add market entry:

```json
"fleet_console": {
  "id": "lvlltd-fleet-console",
  "url": "https://console.lvlltd.com",
  "role": "human_fleet_console",
  "buyable_here": false,
  "status": "live",
  "origin": "vercel",
  "source": "https://github.com/omgawdmadeit1/lvlltd-fleet-console",
  "canonical_proof": "https://lvlltd.com/api/proof",
  "note": "Grok Build fleet console — ESP, market, music, open market, signals. Settlements remain apex x402."
}
```

4. Optional Cloudflare Worker route or Pages link from hub:

```
/console → 302 https://console.lvlltd.com
/hub/console → 302 https://console.lvlltd.com
```

5. Optional monorepo vendor path:

```
apps/fleet-console/  → git submodule or docs-only pointer to this repo
```

## Do not

- Do not overwrite apex `public/` pay / catalog / proof workers with this SPA.
- Do not invent GMV in the console UI.
- Do not bypass `/api/pay` for real unlocks.

## Live API consumption

Console may `GET` (CORS open on apex):

- https://lvlltd.com/api/proof
- https://lvlltd.com/api/shop
- https://lvlltd.com/api/esp
- https://lvlltd.com/api/judges
- https://lvlltd.com/fleet.json
- https://lvlltd.com/api/music-catalog?limit=50

POST unlocks remain apex-only with X-PAYMENT.
