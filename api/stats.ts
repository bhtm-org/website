import { list, put } from '@vercel/blob';
import { VercelRequest, VercelResponse, isAuthorized, readJsonBody, sendJson } from './_auth.js';

const STATS_PATH = 'stats/visits.json';

interface VisitStats {
  totalVisits: number;
  totalPageViews: number;
  todayVisits: number;
  todayPageViews: number;
  todayDate: string;
  lastUpdated: string;
  daily: Record<string, number>;
  dailyPageViews: Record<string, number>;
  pages: Record<string, number>;
  countries: Record<string, number>;
  cities: Record<string, number>;
  devices: Record<string, number>;
  os: Record<string, number>;
  browsers: Record<string, number>;
  referrers: Record<string, number>;
}

const BOT_RE =
  /bot|crawl|spider|slurp|lighthouse|pagespeed|headlesschrome|playwright|puppeteer|phantomjs|curl|wget|python-requests|python-urllib|axios|httpclient|facebookexternalhit|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp|bingpreview|embedly|quora|vercel-screenshot|uptime|pingdom|gtmetrix|semrush|ahrefs/i;

function isBot(ua: string): boolean {
  if (!ua || ua.length < 15) return true;
  return BOT_RE.test(ua);
}

function todayIST(): string {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function getHeader(req: VercelRequest, name: string): string {
  const val = req.headers[name.toLowerCase()];
  if (Array.isArray(val)) return val[0] || '';
  return val || '';
}

function countryName(code: string): string {
  const clean = code.trim().toUpperCase();
  if (!clean || clean === 'XX') return 'Unknown';
  try {
    const display = new Intl.DisplayNames(['en'], { type: 'region' });
    return display.of(clean) || clean;
  } catch {
    return clean;
  }
}

function parseDevice(ua: string): string {
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) return 'Tablet';
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile|wpdesktop/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function parseOS(ua: string): string {
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/windows/i.test(ua)) return 'Windows';
  if (/mac os x|macintosh/i.test(ua)) return 'macOS';
  if (/ubuntu/i.test(ua)) return 'Ubuntu';
  if (/linux/i.test(ua)) return 'Linux';
  if (/cros/i.test(ua)) return 'ChromeOS';
  return 'Other';
}

function parseBrowser(ua: string): string {
  const isMobile = /mobile|iphone|ipod|android/i.test(ua);
  if (/vivobrowser/i.test(ua)) return 'vivo Browser';
  if (/samsungbrowser/i.test(ua)) return 'Samsung Browser';
  if (/edg\//i.test(ua)) return isMobile ? 'Edge Mobile' : 'Microsoft Edge';
  if (/opr\/|opera/i.test(ua)) return isMobile ? 'Opera Mobile' : 'Opera';
  if (/chrome|crios/i.test(ua)) return isMobile ? 'Chrome Mobile' : 'Chrome';
  if (/firefox|fxios/i.test(ua)) return isMobile ? 'Firefox Mobile' : 'Firefox';
  if (/safari/i.test(ua)) return isMobile ? 'Mobile Safari' : 'Safari';
  return 'Other';
}

function parseReferrer(rawRef: string): string {
  if (!rawRef) return 'Direct';
  try {
    const host = new URL(rawRef).hostname.replace(/^www\./, '').toLowerCase();
    if (!host || host.includes('banuhashimtalimimission.org') || host.includes('bhtm-org.vercel.app')) {
      return 'Internal';
    }
    if (host.includes('whatsapp') || host.includes('wa.me')) return 'WhatsApp';
    if (host.includes('google.')) return 'Google';
    if (host.includes('facebook.') || host.includes('fb.')) return 'Facebook';
    if (host.includes('instagram.')) return 'Instagram';
    if (host.includes('youtube.') || host.includes('youtu.be')) return 'YouTube';
    if (host.includes('t.co') || host.includes('twitter.') || host.includes('x.com')) return 'X / Twitter';
    if (host.includes('bing.')) return 'Bing';
    return host;
  } catch {
    return 'Direct';
  }
}

function bump(map: Record<string, number>, key: string, maxKeys = 25): void {
  if (!key || key === 'Internal') return;
  map[key] = (map[key] || 0) + 1;
  const keys = Object.keys(map);
  if (keys.length > maxKeys) {
    keys
      .sort((a, b) => map[a] - map[b])
      .slice(0, keys.length - maxKeys)
      .forEach((k) => delete map[k]);
  }
}

function cleanMap(val: unknown): Record<string, number> {
  return val && typeof val === 'object' ? { ...(val as Record<string, number>) } : {};
}

async function readStats(): Promise<VisitStats> {
  const today = todayIST();
  const empty: VisitStats = {
    totalVisits: 0,
    totalPageViews: 0,
    todayVisits: 0,
    todayPageViews: 0,
    todayDate: today,
    lastUpdated: new Date().toISOString(),
    daily: {},
    dailyPageViews: {},
    pages: {},
    countries: {},
    cities: {},
    devices: {},
    os: {},
    browsers: {},
    referrers: {},
  };

  const { blobs } = await list({ prefix: STATS_PATH, limit: 1 });
  if (!blobs.length) return empty;

  try {
    const resp = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: 'no-store' });
    if (!resp.ok) return empty;
    const data = (await resp.json()) as Partial<VisitStats>;
    const daily = cleanMap(data.daily);
    const dailyPageViews = cleanMap(data.dailyPageViews);
    const totalVisits = Number(data.totalVisits) || 0;
    const totalPageViews = Math.max(totalVisits, Number(data.totalPageViews) || 0);
    return {
      totalVisits,
      totalPageViews,
      todayVisits: daily[today] || 0,
      todayPageViews: dailyPageViews[today] || daily[today] || 0,
      todayDate: today,
      lastUpdated: data.lastUpdated || new Date().toISOString(),
      daily,
      dailyPageViews,
      pages: cleanMap(data.pages),
      countries: cleanMap(data.countries),
      cities: cleanMap(data.cities),
      devices: cleanMap(data.devices),
      os: cleanMap(data.os),
      browsers: cleanMap(data.browsers),
      referrers: cleanMap(data.referrers),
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
      const ua = getHeader(req, 'user-agent');
      if (isBot(ua)) {
        sendJson(res, 200, { skipped: 'bot' });
        return;
      }

      const body = await readJsonBody<{
        path?: string;
        isUnique?: boolean;
        referrer?: string;
      }>(req);

      const rawPath = typeof body.path === 'string' ? body.path : '/';
      const cleanPath = rawPath.split('?')[0].slice(0, 60) || '/';
      if (cleanPath.startsWith('/admin') || cleanPath.startsWith('/api')) {
        sendJson(res, 200, { skipped: 'internal' });
        return;
      }

      const isUnique = Boolean(body.isUnique);
      const today = todayIST();
      const stats = await readStats();

      // Always record page view
      stats.totalPageViews += 1;
      stats.dailyPageViews[today] = (stats.dailyPageViews[today] || 0) + 1;
      stats.todayPageViews = stats.dailyPageViews[today];
      bump(stats.pages, cleanPath, 20);

      // Record unique visitor & demographic breakdown once per browser/day
      if (isUnique) {
        stats.totalVisits += 1;
        stats.daily[today] = (stats.daily[today] || 0) + 1;
        stats.todayVisits = stats.daily[today];

        const country = countryName(getHeader(req, 'x-vercel-ip-country'));
        const rawCity = getHeader(req, 'x-vercel-ip-city');
        let city = 'Unknown';
        if (rawCity) {
          try {
            city = decodeURIComponent(rawCity);
          } catch {
            city = rawCity;
          }
        }
        const device = parseDevice(ua);
        const osName = parseOS(ua);
        const browser = parseBrowser(ua);
        const ref = parseReferrer(body.referrer || getHeader(req, 'referer'));

        bump(stats.countries, country, 20);
        if (city && city !== 'Unknown') bump(stats.cities, city, 15);
        bump(stats.devices, device, 5);
        bump(stats.os, osName, 10);
        bump(stats.browsers, browser, 10);
        bump(stats.referrers, ref, 15);
      }

      stats.todayDate = today;
      stats.lastUpdated = new Date().toISOString();

      // Retain last 30 days
      for (const map of [stats.daily, stats.dailyPageViews]) {
        const keys = Object.keys(map).sort();
        if (keys.length > 30) {
          for (const k of keys.slice(0, keys.length - 30)) {
            delete map[k];
          }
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
