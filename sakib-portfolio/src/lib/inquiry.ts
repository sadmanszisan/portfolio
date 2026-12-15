import { inquiryTypes, type InquiryType } from '../data/site';

export interface Inquiry {
  name: string;
  email: string;
  type: InquiryType;
  organization: string;
  message: string;
}

export type ParseResult = { ok: true; data: Inquiry } | { ok: false; error: string };

const types = new Set<string>(inquiryTypes.map((t) => t.value));
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseInquiry(raw: unknown): ParseResult {
  if (typeof raw !== 'object' || raw === null) return { ok: false, error: 'Invalid request.' };
  const r = raw as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

  const name = str(r.name, 120);
  const email = str(r.email, 200);
  const type = str(r.type, 40);
  const organization = str(r.organization, 160);
  const message = str(r.message, 4000);

  if (name.length < 2) return { ok: false, error: 'Please enter your name.' };
  if (!EMAIL.test(email)) return { ok: false, error: 'Please enter a valid email address.' };
  if (!types.has(type)) return { ok: false, error: 'Please choose an inquiry type.' };
  if (message.length < 10) return { ok: false, error: 'Please add a few more details.' };

  return { ok: true, data: { name, email, type: type as InquiryType, organization, message } };
}
