import { list, put } from '@vercel/blob';
import { VercelRequest, VercelResponse, isAuthorized, readJsonBody, sendJson } from './_auth.js';

const STATS_PATH = 'stats/visits.json';

interface VisitStats {
  totalVisits: number;
  todayVisits: number;
  todayDate: string;
  lastUpdated: string;
  daily: Record<string, number>;
  pages: Record<string, number>;
}

function todayIST(): string {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

async function readStats(): Promise<VisitStats> {
  const today = todayIST();
  const empty: VisitStats = {
    totalVisits: 0,
    todayVisits: 0,
    todayDate: today,
    lastUpdated: new Date().toISOString(),
    daily: {},
    pages: {},
  };

  const { blobs } = await list({ prefix: STATS_PATH, limit: 1 });
  if (!blobs.length) return empty;

  try {
    const resp = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: 'no-store' });
    if (!resp.ok) return empty;
    const data = (await resp.json()) as Partial<VisitStats>;
    const daily = data.daily && typeof data.daily === 'object' ? data.daily : {};
    return {
      totalVisits: Number(data.totalVisits) || 0,
      todayVisits: daily[today] || 0,
      todayDate: today,
      lastUpdated: data.lastUpdated || new Date().toISOString(),
      daily,
      pages: data.pages && typeof data.pages === 'object' ? data.pages : {},
    };
  } catch {
    return empty;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'GET') {
    if (!isAuthorized(req)) {
      sendJson(res, 401, { error: 'Admin login required.' });
      return;
    }
    try {
      const stats = await readStats();
      sendJson(res, 200, stats);
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Could not load stats.' });
    }
    return;
  }

  if (req.method === 'POST') {
    try {
      const body = await readJsonBody<{ path?: string }>(req);
      const rawPath = typeof body.path === 'string' ? body.path : '/';
      const cleanPath = rawPath.split('?')[0].slice(0, 60) || '/';
      if (cleanPath.startsWith('/admin') || cleanPath.startsWith('/api')) {
        sendJson(res, 200, { skipped: true });
        return;
      }

      const today = todayIST();
      const stats = await readStats();
      stats.totalVisits += 1;
      stats.daily[today] = (stats.daily[today] || 0) + 1;
      stats.todayVisits = stats.daily[today];
      stats.todayDate = today;
      stats.pages[cleanPath] = (stats.pages[cleanPath] || 0) + 1;
      stats.lastUpdated = new Date().toISOString();

      // Keep last 30 days only so JSON stays tiny
      const keys = Object.keys(stats.daily).sort();
      if (keys.length > 30) {
        for (const k of keys.slice(0, keys.length - 30)) {
          delete stats.daily[k];
        }
      }

      await put(STATS_PATH, JSON.stringify(stats), {
        access: 'public',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: true,
        cacheControlMaxAge: 0,
      });

      sendJson(res, 200, { ok: true });
    } catch (err) {
      sendJson(res, 500, { error: (err as Error).message || 'Could not record visit.' });
    }
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed.' });
}
