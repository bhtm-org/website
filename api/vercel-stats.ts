import { VercelRequest, VercelResponse, isAuthorized, sendJson } from './_auth.js';

const DEFAULT_PROJECT_ID = 'prj_kayvRVNnCaMT14fyNaUm4dNpp9QB';
const DEFAULT_TEAM_ID = 'team_TZ1Et6HsOfnKwThFXDDWQ0ll';

interface AggRow {
  [key: string]: string | number | undefined;
  visitors?: number;
  pageviews?: number;
  timestamp?: string;
}

function countryName(code: string): string {
  const clean = code.trim().toUpperCase();
  if (!clean) return 'Unknown';
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(clean) || clean;
  } catch {
    return clean;
  }
}

async function queryVercel(
  token: string,
  path: string,
  params: Record<string, string>
): Promise<Record<string, unknown>> {
  const url = new URL(`https://api.vercel.com${path}`);
  for (const [k, v] of Object.entries(params)) {
    if (v) url.searchParams.set(k, v);
  }
  const resp = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!resp.ok) {
    const txt = await resp.text().catch(() => '');
    throw new Error(`Vercel Analytics API ${resp.status}: ${txt.slice(0, 120)}`);
  }
  return (await resp.json()) as Record<string, unknown>;
}

function rowsToMap(
  rows: AggRow[],
  key: string,
  formatKey?: (v: string) => string
): Record<string, number> {
  const out: Record<string, number> = {};
  for (const row of rows) {
    const raw = String(row[key] ?? '').trim();
    const label = formatKey ? formatKey(raw) : raw;
    const val = Number(row.visitors || 0);
    if (!label || val <= 0) continue;
    out[label] = (out[label] || 0) + val;
  }
  return out;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  if (!isAuthorized(req)) {
    sendJson(res, 401, { error: 'Admin login required.' });
    return;
  }

  const token = (process.env.VERCEL_ANALYTICS_TOKEN || '').trim();
  const projectId = (process.env.VERCEL_ANALYTICS_PROJECT_ID || DEFAULT_PROJECT_ID).trim();
  const teamId = (process.env.VERCEL_ANALYTICS_TEAM_ID || DEFAULT_TEAM_ID).trim();

  if (!token) {
    sendJson(res, 200, { configured: false });
    return;
  }

  try {
    // 7-day rolling window (Hobby allows up to 30 days)
    const now = new Date();
    const sinceDate = new Date(now.getTime() - 29 * 86400000);
    const untilDate = new Date(now.getTime() + 86400000);
    const baseParams: Record<string, string> = {
      projectId,
      teamId,
      since: `${sinceDate.toISOString().slice(0, 10)}T00:00:00Z`,
      until: `${untilDate.toISOString().slice(0, 10)}T00:00:00Z`,
    };
    const daySince = new Date(now.getTime() - 6 * 86400000).toISOString().slice(0, 10);

    const [
      countRes,
      dayRes,
      countryRes,
      deviceRes,
      osRes,
      browserRes,
      pathRes,
      refRes,
    ] = await Promise.all([
      queryVercel(token, '/v1/query/web-analytics/visits/count', {
        projectId,
        teamId,
        from: `${sinceDate.toISOString().slice(0, 10)}T00:00:00Z`,
        to: `${untilDate.toISOString().slice(0, 10)}T00:00:00Z`,
      }),
      queryVercel(token, '/v1/query/web-analytics/visits/aggregate', {
        ...baseParams,
        since: `${daySince}T00:00:00Z`,
        by: 'day',
      }),
      queryVercel(token, '/v1/query/web-analytics/visits/aggregate', {
        ...baseParams,
        by: 'country',
      }),
      queryVercel(token, '/v1/query/web-analytics/visits/aggregate', {
        ...baseParams,
        by: 'deviceType',
      }),
      queryVercel(token, '/v1/query/web-analytics/visits/aggregate', {
        ...baseParams,
        by: 'osName',
      }),
      queryVercel(token, '/v1/query/web-analytics/visits/aggregate', {
        ...baseParams,
        by: 'browserName',
      }),
      queryVercel(token, '/v1/query/web-analytics/visits/aggregate', {
        ...baseParams,
        by: 'requestPath',
      }),
      queryVercel(token, '/v1/query/web-analytics/visits/aggregate', {
        ...baseParams,
        by: 'referrerHostname',
      }),
    ]);

    const totals = (countRes.data || {}) as { visitors?: number; pageviews?: number };
    const dayRows = (dayRes.data || []) as AggRow[];
    const today = new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const daily: Record<string, number> = {};
    const dailyPageViews: Record<string, number> = {};
    for (const r of dayRows) {
      const ts = String(r.timestamp || '').slice(0, 10);
      if (ts) {
        daily[ts] = Number(r.visitors || 0);
        dailyPageViews[ts] = Number(r.pageviews || 0);
      }
    }

    const pages: Record<string, number> = {};
    for (const r of ((pathRes.data || []) as AggRow[])) {
      const p = String(r.requestPath || '').trim();
      const v = Number(r.visitors || 0);
      if (!p || p === 'Others' || p.startsWith('/admin') || v <= 0) continue;
      pages[p] = v;
    }

    // Use sum of country visitors for total if count endpoint only returns 1 day window
    const countryMap = rowsToMap((countryRes.data || []) as AggRow[], 'country', countryName);
    const totalFromDays = Object.values(daily).reduce((s, n) => s + n, 0);
    const pvFromDays = Object.values(dailyPageViews).reduce((s, n) => s + n, 0);

    const totalVisits = Math.max(Number(totals.visitors || 0), totalFromDays);
    const totalPageViews = Math.max(Number(totals.pageviews || 0), pvFromDays);

    sendJson(res, 200, {
      configured: true,
      source: 'vercel',
      totalVisits,
      totalPageViews,
      todayVisits: daily[today] ?? Number(totals.visitors || 0),
      todayPageViews: dailyPageViews[today] ?? Number(totals.pageviews || 0),
      todayDate: today,
      lastUpdated: new Date().toISOString(),
      daily,
      dailyPageViews,
      pages,
      countries: countryMap,
      cities: {},
      devices: rowsToMap((deviceRes.data || []) as AggRow[], 'deviceType', (v) =>
        v ? v.charAt(0).toUpperCase() + v.slice(1) : 'Unknown'
      ),
      os: rowsToMap((osRes.data || []) as AggRow[], 'osName'),
      browsers: rowsToMap((browserRes.data || []) as AggRow[], 'browserName'),
      referrers: rowsToMap((refRes.data || []) as AggRow[], 'referrerHostname', (v) =>
        v || 'Direct'
      ),
    });
  } catch (err) {
    sendJson(res, 500, {
      configured: true,
      error: (err as Error).message || 'Could not query Vercel Analytics.',
    });
  }
}
