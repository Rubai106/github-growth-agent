// Dependency-free fixed-window limiter (single instance; resets on cold start).
function rateLimit({ windowMs = 60000, max = 60 } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const key = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip || 'unknown';
    const entry = hits.get(key);
    if (!entry || now - entry.start >= windowMs) {
      hits.set(key, { start: now, count: 1 });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.start + windowMs - now) / 1000)));
      return res.status(429).json({ success: false, message: 'Too many requests — please wait a minute and try again.' });
    }
    return next();
  };
}
module.exports = rateLimit;
