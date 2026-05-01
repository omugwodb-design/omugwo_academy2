/**
 * Shared HTTP helpers for /api handlers.
 *
 * These let a handler work identically in two environments:
 *   • Vercel serverless (req.body is auto-parsed; res has .status().json())
 *   • Local Vite dev middleware (raw Node req/res — no body parser, no
 *     Express sugar)
 *
 * The directory name `_lib` is prefixed with `_` so Vercel does not try to
 * deploy it as a serverless function.
 */

export const sendJson = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
};

export const readBody = async (req) => {
  // If something already parsed it (Vercel / a body-parser middleware), reuse.
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.length > 0) {
    try { return JSON.parse(req.body); } catch { return {}; }
  }

  // Otherwise read the raw stream (Vite dev path).
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
};
