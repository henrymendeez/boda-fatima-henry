# Fátima & Henry, invitación de boda

Redesign of the original invitation (bodafatimayhenry.online) as an Estudio Plavi portfolio case study.
Astro 7, GSAP (Flip, SplitText, ScrollTrigger) and Lenis. Static output.

- `npm run dev` – local dev server
- `npm run build` – static build into `dist/`
- `node scripts/shots.mjs [url] [outDir]` – Playwright captures of the opening sequence (desktop and phone)

Copy is verbatim from the original site (`src/data/copy.ts`). Photos are placeholders until the real ones arrive;
every placeholder is labelled in the UI.

Append `?abierto` to the URL to skip the envelope.
