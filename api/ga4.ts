import crypto from 'node:crypto';
import { VercelRequest, VercelResponse, isAuthorized, sendJson } from './_auth.js';

interface ServiceAccount {
  client_email: string;
  private_key: string;
}

interface ReportRow {
  dimensionValues?: { value?: string }[];
  metricValues?: { value?: string }[];
}

function base64Url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

async function getAccessToken(sa: ServiceAccount): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64Url(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/analytics.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    })
  );
  const signingInput = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = base64Url(signer.sign(sa.private_key));
  const assertion = `${signingInput}.${signature}`;

  const resp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  if (!resp.ok) {
    throw new Error(`Google OAuth error (${resp.status})`);
  }
  const data = (await resp.json()) as { access_token?: string };
  if (!data.access_token) throw new Error('Google OAuth token missing.');
  return data.access_token;
}

async function runReport(
  propertyId: string,
  token: string,
  body: Record<string, unknown>
): Promise<ReportRow[]> {
  const resp = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );
  if (!resp.ok) {
    const txt = await resp.text().catch(() => '');
    throw new Error(`GA4 API error (${resp.status}): ${txt.slice(0, 140)}`);
  }
  const data = (await resp.json()) as { rows?: ReportRow[] };
  return data.rows || [];
}

async function runRealtime(propertyId: string, token: string): Promise<number> {
  const resp = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runRealtimeReport`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ metrics: [{ name: 'activeUsers' }] }),
    }
  );
  if (!resp.ok) return 0;
  const data = (await resp.json()) as { rows?: ReportRow[] };
  return Number(data.rows?.[0]?.metricValues?.[0]?.value || 0);
}

function rowsToMap(rows: ReportRow[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const r of rows) {
    const key = r.dimensionValues?.[0]?.value || '';
    const val = Number(r.metricValues?.[0]?.value || 0);
    if (key && key !== '(not set)' && val > 0) {
      out[key] = (out[key] || 0) + val;
    }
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

  const propertyId = (process.env.GA4_PROPERTY_ID || '').trim();
  const saRaw = (process.env.GA4_SERVICE_ACCOUNT_JSON || '').trim();

  if (!propertyId || !saRaw) {
    sendJson(res, 200, { configured: false });
    return;
  }

  try {
    const sa = JSON.parse(saRaw) as ServiceAccount;
    if (!sa.client_email || !sa.private_key) {
      throw new Error('Service account JSON missing client_email or private_key.');
    }

    const token = await getAccessToken(sa);
    const range = [{ startDate: '29daysAgo', endDate: 'today' }];

    const [
      activeUsers,
      totalsRows,
      dailyRows,
      pageRows,
      countryRows,
      cityRows,
      deviceRows,
      osRows,
      browserRows,
      refRows,
    ] = await Promise.all([
      runRealtime(propertyId, token),
      runReport(propertyId, token, {
        dateRanges: range,
        metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
      }),
      runReport(propertyId, token, {
        dateRanges: [{ startDate: '6daysAgo', endDate: 'today' }],
        dimensions: [{ name: 'date' }],
        metrics: [{ name: 'activeUsers' }, { name: 'screenPageViews' }],
      }),
      runReport(propertyId, token, {
        dateRanges: range,
        dimensions: [{ name: 'pagePath' }],
        metrics: [{ name: 'screenPageViews' }],
        limit: 10,
      }),
      runReport(propertyId, token, {
        dateRanges: range,
        dimensions: [{ name: 'country' }],
        metrics: [{ name: 'activeUsers' }],
        limit: 10,
      }),
      runReport(propertyId, token, {
        dateRanges: range,
        dimensions: [{ name: 'city' }],
        metrics: [{ name: 'activeUsers' }],
        limit: 10,
      }),
      runReport(propertyId, token, {
        dateRanges: range,
        dimensions: [{ name: 'deviceCategory' }],
        metrics: [{ name: 'activeUsers' }],
      }),
      runReport(propertyId, token, {
        dateRanges: range,
        dimensions: [{ name: 'operatingSystem' }],
        metrics: [{ name: 'activeUsers' }],
        limit: 10,
      }),
      runReport(propertyId, token, {
        dateRanges: range,
        dimensions: [{ name: 'browser' }],
        metrics: [{ name: 'activeUsers' }],
        limit: 10,
      }),
      runReport(propertyId, token, {
        dateRanges: range,
        dimensions: [{ name: 'sessionDefaultChannelGroup' }],
        metrics: [{ name: 'activeUsers' }],
        limit: 10,
      }),
    ]);

    const today = new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const daily: Record<string, number> = {};
    const dailyPageViews: Record<string, number> = {};
    for (const r of dailyRows) {
      const raw = r.dimensionValues?.[0]?.value || '';
      if (raw.length === 8) {
        const key = `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`;
        daily[key] = Number(r.metricValues?.[0]?.value || 0);
        dailyPageViews[key] = Number(r.metricValues?.[1]?.value || 0);
      }
    }

    const totalVisits = Number(totalsRows[0]?.metricValues?.[0]?.value || 0);
    const totalPageViews = Number(totalsRows[0]?.metricValues?.[1]?.value || 0);

    // Format device labels cleanly (Mobile / Desktop / Tablet)
    const devices: Record<string, number> = {};
    for (const [k, v] of Object.entries(rowsToMap(deviceRows))) {
      const nice = k.charAt(0).toUpperCase() + k.slice(1);
      devices[nice] = v;
    }

    sendJson(res, 200, {
      configured: true,
      source: 'ga4',
      activeUsers,
      totalVisits,
      totalPageViews,
      todayVisits: daily[today] || 0,
      todayPageViews: dailyPageViews[today] || 0,
      todayDate: today,
      lastUpdated: new Date().toISOString(),
      daily,
      dailyPageViews,
      pages: rowsToMap(pageRows),
      countries: rowsToMap(countryRows),
      cities: rowsToMap(cityRows),
      devices,
      os: rowsToMap(osRows),
      browsers: rowsToMap(browserRows),
      referrers: rowsToMap(refRows),
    });
  } catch (err) {
    sendJson(res, 500, {
      configured: true,
      error: (err as Error).message || 'Could not fetch GA4 data.',
    });
  }
}
