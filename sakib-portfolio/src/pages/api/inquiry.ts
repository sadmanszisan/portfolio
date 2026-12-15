import type { APIRoute } from 'astro';
import { createClient } from '@libsql/client/web';
import { TURSO_DATABASE_URL, TURSO_AUTH_TOKEN } from 'astro:env/server';
import { parseInquiry } from '../../lib/inquiry';

export const prerender = false;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (typeof payload === 'object' && payload && (payload as Record<string, unknown>).website) {
    return json({ ok: true });
  }

  const parsed = parseInquiry(payload);
  if (!parsed.ok) return json({ error: parsed.error }, 400);

  if (!TURSO_DATABASE_URL) {
    // Don't silently drop messages when storage isn't configured.
    return json({ error: 'Inquiry storage is not configured yet. Please email directly.' }, 503);
  }

  try {
    const db = createClient({ url: TURSO_DATABASE_URL, authToken: TURSO_AUTH_TOKEN });
    await db.execute(`CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      name TEXT NOT NULL, email TEXT NOT NULL, type TEXT NOT NULL,
      organization TEXT, message TEXT NOT NULL)`);
    const d = parsed.data;
    await db.execute({
      sql: 'INSERT INTO inquiries (name, email, type, organization, message) VALUES (?, ?, ?, ?, ?)',
      args: [d.name, d.email, d.type, d.organization, d.message],
    });
    return json({ ok: true });
  } catch (err) {
    console.error('inquiry insert failed', err);
    return json({ error: 'Something went wrong. Please email directly.' }, 500);
  }
};
