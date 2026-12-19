# Sadman Sakib Zisan: portfolio

Astro 5, Tailwind CSS 4 and TypeScript. Fully static output, so it deploys on Vercel or Cloudflare with no adapter.

```
src/
  data/        types.ts, site.ts (copy, stack, timeline), projects.ts (case studies)
  layouts/     BaseLayout.astro (SEO, Open Graph, JSON-LD, reveal script)
  components/  Hero, Work, ProjectRow, SlotRow, Capabilities, Leadership, Contact, Footer
  pages/       index.astro, 404.astro
  styles/      global.css (design tokens in @theme)
public/        favicon.svg, og-image.png, images/ (put portrait.jpg here)
```

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # type-check
npm run build      # outputs ./dist
```

## Swap the portrait

1. Drop your photo at `public/images/portrait.jpg` (4:5 portrait crop, around 800 x 1000, under 200 KB).
2. That is it. The frame locks to a 4:5 ratio. If the file is missing or fails to load, the image is removed and an "SZ" monogram shows instead, so there is never a broken-image icon.

To use a different filename or format, change `portrait` in `src/data/site.ts`.

## Add or edit projects and live URLs

Everything lives in `src/data/projects.ts`.

- **Add a live URL:** push `{ label, href }` into the project's `links` array. For Gangchil, also delete `urlPending: true`, which removes the "Live URL pending" line.
- **Add a build:** append an object to `projects`. Set `categories` to `client`, `platform` or `prototype` so the filter picks it up.
- **Use a reserved slot:** move an entry from `upcoming` into `projects` and delete it from `upcoming`.

## Connect the contact form

The form is static-host friendly: it posts JSON to whatever URL you put in an environment variable.

1. Create a form with a provider (Formspree, Basin, Web3Forms, or your own Cloudflare Worker or Vercel function).
2. Set `PUBLIC_FORM_ENDPOINT` to its URL in your host's environment settings (see `.env.example`).
3. Web3Forms also needs `PUBLIC_FORM_ACCESS_KEY`. Providers that do not need a key can leave it empty.
4. Redeploy. `PUBLIC_` variables are read at build time.

If `PUBLIC_FORM_ENDPOINT` is empty, the form falls back to opening the visitor's email app with the message pre-filled, so it never silently fails. Validation is client-side, with labelled errors and a honeypot field for spam.

## Deploy

- **Vercel:** import the repo. Astro is auto-detected. Add `SITE_URL` and the form variables.
- **Cloudflare:** build command `npm run build`, output directory `dist` (Pages), or deploy with `npx wrangler deploy` using the included `wrangler.jsonc` (Workers static assets).

Set `SITE_URL` (for example `https://yourdomain.com`) so canonical and Open Graph URLs are absolute.

## Check before publishing

Some architecture notes and stack tags were written from what was known about each build and are not verified against the codebases. Read these and correct anything that does not match what shipped:

- **Gangchil:** the Contact Us form notes and stack tags.
- **Capital de Venture:** stack tags (currently `TypeScript`, `Vercel`) and the "back-end build-out" line.
- **Axion Healthcare Technologies and Apex Dental:** the stack tags and hosting details.
- **Axion Referral & Architecture Network:** the "shared data model" note.
- **Leadership timeline:** periods for SkillForge Arena and Capital de Venture are listed as "Ongoing". Replace with start dates if you want them shown.
- **Hero stat:** "6 shipped or prototyped" counts the entries in `projects.ts` automatically.

## Design tokens

Colours and fonts are defined once in `src/styles/global.css` under `@theme` (`--color-bg`, `--color-ink`, `--color-mute`, `--color-line`, `--color-accent`). Fonts are self-hosted through Fontsource (Schibsted Grotesk and Geist Mono), so there are no third-party font requests.

Motion is limited to a short fade and rise on scroll plus button and link hover states, all using opacity and transform. Everything is disabled under `prefers-reduced-motion`, and content is fully visible if JavaScript is off.
