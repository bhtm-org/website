import {
  VercelRequest,
  VercelResponse,
  clearSessionCookie,
  createSessionToken,
  isAuthorized,
  readJsonBody,
  sendJson,
  setSessionCookie,
  verifyPassword,
} from './_auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method === 'GET') {
    sendJson(res, 200, { authenticated: isAuthorized(req) });
    return;
  }

  if (req.method === 'POST') {
    try {
      const body = await readJsonBody<{ password?: string }>(req);
      const password = typeof body.password === 'string' ? body.password : '';
      if (!verifyPassword(password)) {
        sendJson(res, 401, { error: 'Incorrect admin password.' });
        return;
      }
      const token = createSessionToken();
      setSessionCookie(res, token);
      sendJson(res, 200, { authenticated: true });
      return;
    } catch {
      sendJson(res, 400, { error: 'Invalid login request.' });
      return;
    }
  }

  if (req.method === 'DELETE') {
    clearSessionCookie(res);
    sendJson(res, 200, { authenticated: false });
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed.' });
}
