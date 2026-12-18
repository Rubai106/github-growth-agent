const express = require('express');
const cors = require('cors');

const errorHandler = require('./middlewares/errorHandler');
const rateLimit = require('./middlewares/rateLimit');
const repoRoutes = require('./modules/repo/repo.routes');
const readmeRoutes = require('./modules/readme/readme.routes');
const profileRoutes = require('./modules/profile/profile.routes');

const app = express();

// Middlewares
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map((o) => o.trim()).filter(Boolean);
app.use(cors({
  // Same-origin (Vercel) needs no CORS. Cross-origin only for explicit
  // allowlist / local dev; never '*' with credentials.
  origin: allowedOrigins?.length
    ? allowedOrigins
    : process.env.NODE_ENV === 'production'
      ? false
      : ['http://localhost:5173', 'http://127.0.0.1:5173'],
}));
app.use(express.json({ limit: '64kb' }));
app.use('/api', rateLimit({ windowMs: 60000, max: 60 }));

// API Routes
app.use('/api/repo', repoRoutes);
app.use('/api/readme', readmeRoutes);
app.use('/api/profile', profileRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'GitHub Growth Agent API is running',
    hasToken: !!process.env.GITHUB_TOKEN,
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global error handler (must be last)
app.use(errorHandler);

module.exports = app;
