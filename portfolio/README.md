# Sadman Sakib Zisan: portfolio

Astro 5, Tailwind CSS 4 and TypeScript. Fully static output, so it deploys on Vercel or Cloudflare with no adapter.

```
src/
  data/        types.ts, site.ts (copy, stack, timeline), projects.ts (case studies)
  layouts/     BaseLayout.astro (SEO, Open Graph, JSON-LD, reveal script)
  components/  Hero, Marquee, Work, ProjectRow, Capabilities, Leadership, Contact, Footer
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

## Portrait

Your photo is already in place as `public/images/portrait.jpg` (4:5, 960 x 1200) with WebP versions, `portrait.webp` and `portrait-480.webp`, that browsers load first for speed. To replace it, export a new 4:5 image to all three filenames (or delete the two `.webp` files and the page falls back to the JPG). If the file is missing or fails to load, an "SZ" monogram shows instead. To use a different filename, change `portrait` in `src/data/site.ts`. `public/og-image.png` (the link-preview card) uses the same photo.

## Add or edit projects and live URLs

Everything lives in `src/data/projects.ts`.

- **Add or change a live URL:** edit the project's `links` array (`{ label, href }`).
- **Add a build:** append an object to `projects`. Set `categories` to `client`, `platform` or `prototype` so the filter picks it up.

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
- **Capital de Venturé:** stack tags (currently `TypeScript`, `Vercel`) and the "back-end build-out" line.
- **Axion Healthcare Technologies and Apex Dental:** the stack tags and hosting details.
- **Axion Referral & Architecture Network:** the "shared data model" note.
- **Leadership timeline:** roles, dates and descriptions come from your LinkedIn screenshots (Axion Oct 2026, Capital de Venturé Jul 2026, SkillForge Arena Jun 2026, BYMUN Oct 2026). Edit them in `src/data/site.ts`.

## Performance notes

- Fully static, with a small script bundle (Lenis plus about 150 lines of motion code).
- Portrait ships as WebP with responsive sizes, with the JPG as fallback, and the main font file is preloaded.
- The smooth-scroll frame loop sleeps when you are not scrolling, and the marquee pauses when off screen.
- Build output is plain HTML, CSS and JS, so Vercel and Cloudflare serve it straight from the edge cache.

## Design tokens

Colours and fonts are defined once in `src/styles/global.css` under `@theme` (`--color-bg`, `--color-ink`, `--color-mute`, `--color-line`, `--color-accent`). Fonts are self-hosted through Fontsource (Schibsted Grotesk and Geist Mono). The butterscotch accent is `--color-accent` (with `--color-accent-hi` for hover); change those two values to retheme the whole site, so there are no third-party font requests.

## Motion

- **Smooth scrolling:** inertial scroll through Lenis, with anchor links that glide and offset for the header.
- **Hero intro:** headline words rise out of masks in sequence, the portrait is revealed by a curtain with a slow settle, .
- **While scrolling:** a progress hairline under the header, a header that hides on scroll down and returns on scroll up, section highlighting in the nav, hairlines that draw in as rows arrive, and a gentle portrait drift.
- **Pointer (mouse devices only):** the portrait shifts slightly with the cursor, the main buttons are magnetic, and hovering a project row dims the others and draws an accent line.
- **Filters:** changing a filter restarts a staggered entrance on the visible builds.
- **Stack marquee:** a slow ticker that pauses on hover.

Everything uses opacity and transform. Under `prefers-reduced-motion` the page is static: no smooth scrolling, no intro, no marquee movement, all content visible. With JavaScript off, all content is also visible. Motion code lives in `src/scripts/motion.ts` and the styles in `src/styles/global.css`.
