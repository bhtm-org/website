import crypto from 'node:crypto';
import { list, put } from '@vercel/blob';
import { VercelRequest, VercelResponse, isAuthorized, readJsonBody, sendJson } from './_auth.js';

const INQUIRIES_PATH = 'data/inquiries.json';

export interface InquiryRecord {
  id: string;
  source: 'contact' | 'competition';
  channel: 'whatsapp' | 'email';
  name: string;
  parentName?: string;
  studentClass?: string;
  phone?: string;
  city?: string;
  role?: string;
  message?: string;
  eventTitle?: string;
  lang?: string;
  createdAt: string;
}

function clean(v: unknown, max = 400): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

async function readInquiries(): Promise<InquiryRecord[]> {
  const { blobs } = await list({ prefix: INQUIRIES_PATH, limit: 1 });
  if (!blobs.length) return [];
  try {
    const resp = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: 'no-store' });
    if (!resp.ok) return [];
    const data = await resp.json();
    return Array.isArray(data) ? (data as InquiryRecord[]) : [];
  } catch {
    return [];
  }
}

async function saveInquiries(items: InquiryRecord[]): Promise<void> {
  await put(INQUIRIES_PATH, JSON.stringify(items), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 0,
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'POST') {
    try {
      const body = await readJsonBody<Record<string, unknown>>(req);
      const name = clean(body.name, 120);
      if (!name) {
        sendJson(res, 400, { error: 'Name is required.' });
        return;
      }

      const source = body.source === 'competition' ? 'competition' : 'contact';
      const channel = body.channel === 'email' ? 'email' : 'whatsapp';

      const record: InquiryRecord = {
        id: `inq-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        source,
        channel,
        name,
        parentName: clean(body.parentName, 120),
        studentClass: clean(body.studentClass, 80),
        phone: clean(body.phone, 30),
        city: clean(body.city, 80),
        role: clean(body.role, 60),
        message: clean(body.message, 800),
        eventTitle: clean(body.eventTitle, 140),
        lang: clean(body.lang, 10) || 'en',
        createdAt: new Date().toISOString(),
      };

      const existing = await readInquiries();
      const next = [record, ...existing].slice(0, 500);
      await saveInquiries(next);

      sendJson(res, 201, { ok: true, id: record.id });
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Could not save inquiry.' });
    }
    return;
  }

  if (!isAuthorized(req)) {
    sendJson(res, 401, { error: 'Admin login required.' });
    return;
  }

  if (req.method === 'GET') {
    try {
      const items = await readInquiries();
      sendJson(res, 200, { items });
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Could not load inquiries.' });
    }
    return;
  }

  if (req.method === 'DELETE') {
    try {
      const reqUrl = new URL(req.url || '/', 'https://banuhashimtalimimission.org');
      const id = (reqUrl.searchParams.get('id') || '').trim();
      if (!id) {
        sendJson(res, 400, { error: 'Inquiry id is required.' });
        return;
      }
      const existing = await readInquiries();
      const next = existing.filter((i) => i.id !== id);
      await saveInquiries(next);
      sendJson(res, 200, { ok: true, items: next });
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Could not delete inquiry.' });
    }
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed.' });
}
