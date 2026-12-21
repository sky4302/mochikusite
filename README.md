# Mochiku Landing Page

Official marketing site and APK download portal for [**Mochiku (餅ク)**](https://github.com/sky4302/mochiku), deployed on Cloudflare Workers + Static Assets at [`https://mochiku.fif4302.workers.dev`](https://mochiku.fif4302.workers.dev).

> [!NOTE]
> This repository contains **only the web landing page** and Cloudflare Worker release proxy. The Android app source code lives separately at [`sky4302/mochiku`](https://github.com/sky4302/mochiku).

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), Phosphor Icons (`@phosphor-icons/react`), self-hosted `@fontsource` (`Geist`, `Inter`, `Geist Mono`)
- **Edge Runtime:** Cloudflare Workers + Static Assets ([`wrangler.jsonc`](wrangler.jsonc), [`worker/index.ts`](worker/index.ts))
- **Design System:** Adopted from Resend's [`DESIGN.md`](DESIGN.md) (pure `#000000` OLED canvas, `#06060a` / `#0a0a0c` / `#101012` depth ladder, `1px` translucent hairlines)

---

## Local Development (Contributors)

You do **not** need Cloudflare account credentials to redesign or preview the site locally.

```bash
# 1. Install dependencies
npm install

# 2. Start Vite dev server (falls back cleanly to direct GitHub APK release links)
npm run dev

# 3. Optional: run the local Vite build + Cloudflare Worker (/api/release) together
npm run cf:dev

# 4. Run linter and production typecheck/build before opening a PR
npm run lint
npm run build
```

---

## Design & Content Guidelines for PRs

1. **Design Tokens:** Check [`DESIGN.md`](DESIGN.md) and [`src/index.css`](src/index.css) before changing surfaces, borders, or typography.
2. **DMCA & Store Compliance:** Do **not** add copyrighted manga/manhwa covers or third-party scanlation extension names anywhere on the page. Keep showcase visuals under `public/media/showcase/` free of OS clock/WiFi/battery status bars.
3. **Attribution & Disclaimer:** Preserve upstream credits ([Komikku](https://github.com/komikku-app/komikku), [TachiyomiSY](https://github.com/jobobby04/TachiyomiSY), [Mihon](https://github.com/mihonapp/mihon), [Mochy-Music](https://github.com/realidkroo/Mochy-Music)) and the legal disclaimer inside [`src/components/Footer.tsx`](src/components/Footer.tsx).

---

## Deploying to Cloudflare Workers

- **Manual deploy (owner):**
  ```bash
  npm run deploy
  ```
- **Automatic deploy via GitHub PR merges:** Connect `sky4302/mochikusite` in Cloudflare Dashboard under **Workers & Pages -> `mochiku` -> Settings -> Build** (`Build command: npm run build`, `Deploy command: npx wrangler deploy`).
