# Fátima & Henry: wedding invitation (portfolio copy)

A faithful copy of the invitation (originally at bodafatimayhenry.online). The
original source is gone, so `site/` holds the original page, stylesheet and
script, with the same sections, order, layout, text and animations.

What differs from the original, and only this:

- **Tailwind is precompiled.** The original ran the Tailwind Play CDN in the
  browser. `tailwind.config.cjs` holds the exact same config, and
  `npm run build` compiles it to `site/assets/tailwind.css`.
- **Demo backend.** The script's Supabase import points to
  `site/vendor/supabase-demo.js`: RSVPs and song suggestions show the original
  confirmation (and confetti) but nothing is stored or sent. The private
  admin page redirects home.
- **Photo placeholders.** The seven photos the original hotlinked have expired;
  `site/img/*.svg` stand in until the real ones arrive.
- **Gift link** points to the registry at regalos.bodafatimayhenry.online.
- **Staging is noindex** (`site/_headers`).
- **Polish layer** (2026-12 improvement plan): `site/assets/polish.css` and
  `site/assets/polish.js` load after the original files and only restyle and
  animate: readable body copy, 22 px radios, hero names split so nothing
  dangles, full-screen hero on phones, the countdown's finished state, scroll
  reveals, the map loading on tap and small "Demo" notes on the forms. The
  original script is untouched. Delete both files and their two tags in
  `index.html` to get the faithful copy back.

## Run and deploy

```sh
npm install
npm run dev      # builds Tailwind, then wrangler dev
npm run deploy   # Workers Builds runs build + deploy on push to main
```

Hosted on Cloudflare Workers at https://boda.estudioplavi.com (staging).
The earlier Astro redesign is kept on the `redesign-concept` branch.

Deploys: Cloudflare Workers Builds runs `npm run build` then `npx wrangler deploy` on every push to main. If a push does not deploy, check that the Worker still shows the GitHub repo as connected (Settings, Builds).
