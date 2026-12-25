import crypto from 'node:crypto';
import { del, list, put } from '@vercel/blob';
import { VercelRequest, VercelResponse, isAuthorized, readJsonBody, sendJson } from './_auth.js';

const INDEX_PATH = 'data/media-index.json';

interface LocalizedText {
  en: string;
  gu: string;
  ur: string;
}

export interface UploadedMediaItem {
  id: string;
  kind: 'photo' | 'video';
  src: string;
  poster?: string;
  youtubeId?: string;
  location: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  createdAt: string;
  isUploaded: true;
}

function extractYouTubeId(input: string): string | null {
  try {
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') {
        const id = parts[1] || '';
        return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

async function readMediaIndex(): Promise<UploadedMediaItem[]> {
  const { blobs } = await list({ prefix: INDEX_PATH, limit: 1 });
  if (!blobs.length) return [];
  try {
    const resp = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: 'no-store' });
    if (!resp.ok) return [];
    const items = await resp.json();
    return Array.isArray(items) ? (items as UploadedMediaItem[]) : [];
  } catch {
    return [];
  }
}

async function saveMediaIndex(items: UploadedMediaItem[]): Promise<void> {
  await put(INDEX_PATH, JSON.stringify(items), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 0,
  });
}

function safeLocalized(en: string, gu?: string, ur?: string, fallback = ''): LocalizedText {
  const base = (en || gu || ur || fallback).trim().slice(0, 300);
  return {
    en: base,
    gu: (gu || base).trim().slice(0, 300),
    ur: (ur || base).trim().slice(0, 300),
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'GET') {
    try {
      const items = await readMediaIndex();
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=10, stale-while-revalidate=60');
      res.end(JSON.stringify({ items }));
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Could not load media.' });
    }
    return;
  }

  if (!isAuthorized(req)) {
    sendJson(res, 401, { error: 'Admin login required.' });
    return;
  }

  if (req.method === 'POST') {
    try {
      const body = await readJsonBody<{
        kind?: 'photo' | 'video';
        dataUrl?: string;
        youtubeUrl?: string;
        titleEn?: string;
        titleGu?: string;
        titleUr?: string;
        locationEn?: string;
        captionEn?: string;
      }>(req);

      const title = safeLocalized(body.titleEn || '', body.titleGu, body.titleUr);
      if (!title.en) {
        sendJson(res, 400, { error: 'Title is required.' });
        return;
      }

      const location = safeLocalized(body.locationEn || 'Anand, Gujarat');
      const caption = safeLocalized(body.captionEn || '');
      const id = `u-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;

      let newItem: UploadedMediaItem;

      if (body.kind === 'video') {
        const ytId = extractYouTubeId(body.youtubeUrl || '');
        if (!ytId) {
          sendJson(res, 400, { error: 'Please paste a valid YouTube video URL.' });
          return;
        }
        newItem = {
          id,
          kind: 'video',
          src: `https://www.youtube.com/embed/${ytId}?rel=0`,
          poster: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`,
          youtubeId: ytId,
          location,
          title,
          caption,
          createdAt: new Date().toISOString(),
          isUploaded: true,
        };
      } else {
        const dataUrl = typeof body.dataUrl === 'string' ? body.dataUrl : '';
        const match = dataUrl.match(/^data:(image\/(jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
        if (!match) {
          sendJson(res, 400, { error: 'Please upload a valid JPG, PNG, or WebP image.' });
          return;
        }
        const mime = match[1] === 'image/jpg' ? 'image/jpeg' : match[1];
        const ext = match[2] === 'jpeg' ? 'jpg' : match[2];
        const buffer = Buffer.from(match[3], 'base64');
        if (buffer.length > 3.8 * 1024 * 1024) {
          sendJson(res, 400, { error: 'Image is too large (max 3.8 MB).' });
          return;
        }

        const blob = await put(`uploads/${id}.${ext}`, buffer, {
          access: 'public',
          contentType: mime,
          addRandomSuffix: false,
          cacheControlMaxAge: 31536000,
        });

        newItem = {
          id,
          kind: 'photo',
          src: blob.url,
          location,
          title,
          caption,
          createdAt: new Date().toISOString(),
          isUploaded: true,
        };
      }

      const items = await readMediaIndex();
      items.unshift(newItem);
      await saveMediaIndex(items);

      sendJson(res, 201, { item: newItem, items });
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Upload failed.' });
    }
    return;
  }

  if (req.method === 'DELETE') {
    try {
      const reqUrl = new URL(req.url || '/', 'https://banuhashimtalimimission.org');
      const id = (reqUrl.searchParams.get('id') || '').trim();
      if (!id) {
        sendJson(res, 400, { error: 'Media id is required.' });
        return;
      }

      const items = await readMediaIndex();
      const target = items.find((i) => i.id === id);
      if (!target) {
        sendJson(res, 404, { error: 'Media item not found.' });
        return;
      }

      if (target.kind === 'photo' && target.src.includes('.blob.vercel-storage.com')) {
        try {
          await del(target.src);
        } catch {
          // Proceed even if blob was already removed
        }
      }

      const next = items.filter((i) => i.id !== id);
      await saveMediaIndex(next);
      sendJson(res, 200, { ok: true, items: next });
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Delete failed.' });
    }
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed.' });
}
