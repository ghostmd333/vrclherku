// Shared Heroku API proxy: used by Express (Heroku) and Vercel serverless.
const ALLOW = /^\/(account|apps|apps\/[A-Za-z0-9_.-]+|apps\/[A-Za-z0-9_.-]+\/dynos)$/;

module.exports = async function handler(req, res) {
  try {
    const path = String(req.query.path || '');
    const key = req.headers['x-heroku-key'];
    const method = req.method;
    if (!key) return res.status(401).json({ message: 'API key missing' });
    if (!ALLOW.test(path)) return res.status(400).json({ message: 'Path not allowed' });
    if (!['GET', 'DELETE'].includes(method)) return res.status(405).json({ message: 'Method not allowed' });
    if (method === 'DELETE' && !path.startsWith('/apps/')) return res.status(400).json({ message: 'Not allowed' });

    const r = await fetch('https://api.heroku.com' + path, {
      method,
      headers: {
        Accept: 'application/vnd.heroku+json; version=3',
        Authorization: 'Bearer ' + key
      }
    });
    const text = await r.text();
    res.status(r.status).setHeader('Content-Type', 'application/json').send(text || '{}');
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
