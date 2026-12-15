# Sakib Portfolio (Astro + TypeScript + Tailwind v4)

```bash
npm install
npm run dev        # http://localhost:4321
npm run build
npx wrangler deploy   # Cloudflare (or swap adapter for Vercel, see astro.config.mjs)
```

- Content: `src/data/site.ts`
- Inquiry API: `src/pages/api/inquiry.ts` (validation in `src/lib/inquiry.ts`)
- Turso: create a DB, then set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` (see `.env.example`). The `inquiries` table is created on first submit. Without these, the form returns a 503 pointing visitors to email.
