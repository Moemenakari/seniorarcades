require('./config/env');
const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();

const allowedOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : null;

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (!allowedOrigins || allowedOrigins.length === 0) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    if (origin.endsWith('.vercel.app')) return callback(null, true);
    callback(new Error(`CORS: Origin ${origin} not allowed`));
  },
}));
app.use(express.json({ limit: '4mb' }));

/**
 * Public read-only data (catalog, ratings, gallery, locations) is the same
 * for every visitor, so Vercel's CDN keeps a copy near the visitor for a
 * minute and keeps serving it while it refreshes in the background. Most
 * page views then never reach the function or the database.
 * Anything sent with a login token is never cached.
 */
const PUBLIC_CACHED = [
  /^\/api\/(products|games)(\/featured|\/\d+)?\/?$/,
  /^\/api\/ratings\/(popular|platform\/public|game\/\d+)\/?$/,
  /^\/api\/sponsorship\/gallery\/?$/,
  /^\/api\/(locations|case-studies|settings)\/?$/,
];
app.use((req, res, next) => {
  const isPublicRead = req.method === 'GET'
    && !req.headers.authorization
    && PUBLIC_CACHED.some((re) => re.test(req.path));
  res.set('Cache-Control', 'private, no-store');
  if (isPublicRead) {
    // Only successful answers are cached; an error must not stick for a minute.
    const json = res.json.bind(res);
    res.json = (body) => {
      if (res.statusCode < 400) {
        res.set('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=86400');
      }
      return json(body);
    };
  }
  next();
});

const eventRoutes = require('./routes/event.routes');
const financeRoutes = require('./routes/finance.routes');
const productRoutes = require('./routes/product.routes');
const clientRoutes = require('./routes/client.routes');
const archiveRoutes = require('./routes/archive.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const authRoutes = require('./routes/auth.routes');
const ratingRoutes = require('./routes/rating.routes');
const sponsorshipRoutes = require('./routes/sponsorship.routes');
const uploadRoutes = require('./routes/upload.routes');
const { adminProtect, superProtect } = require('./middleware/admin.middleware');
const { logAction } = require('./utils/logger');

app.use('/api/events', adminProtect, eventRoutes);
app.use('/api/finances', adminProtect, financeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/games', productRoutes);
app.use('/api/clients', adminProtect, clientRoutes);
app.use('/api/archive', adminProtect, archiveRoutes);
app.use('/api/dashboard', adminProtect, dashboardRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/sponsorship', sponsorshipRoutes);
app.use('/api/upload', adminProtect, uploadRoutes);

// Public: completed case studies with safe fields only (see the controller).
app.get('/api/case-studies', require('./controllers/caseStudy.controller').listPublic);

app.get('/api/locations', async (req, res) => {
  try {
    const locations = await db.prepare('SELECT * FROM locations ORDER BY created_at DESC').all();
    res.json(locations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/locations', adminProtect, async (req, res) => {
  try {
    const { name, image_url } = req.body;
    const info = await db.prepare('INSERT INTO locations (name, image_url) VALUES ($1, $2)').run(name, image_url);
    res.json({ id: info.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/locations/:id', adminProtect, async (req, res) => {
  try {
    const { name, image_url } = req.body;
    await db.prepare('UPDATE locations SET name = $1, image_url = $2 WHERE id = $3').run(name, image_url, req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/locations/:id', adminProtect, async (req, res) => {
  try {
    await db.prepare('DELETE FROM locations WHERE id = $1').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/settings', async (req, res) => {
  try {
    const settings = await db.prepare('SELECT * FROM settings').all();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/settings', adminProtect, async (req, res) => {
  try {
    await db.prepare("UPDATE settings SET setting_value = $1 WHERE setting_key = 'ticker_text'").run(req.body.ticker_text);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/settings/cycle', async (req, res) => {
  try {
    const row = await db.prepare("SELECT setting_value FROM settings WHERE setting_key = 'cycle_start_date'").get();
    res.json({ start_date: row ? row.setting_value : null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/settings/cycle', superProtect, async (req, res) => {
  const { start_date } = req.body;
  try {
    const existing = await db.prepare("SELECT setting_key FROM settings WHERE setting_key = 'cycle_start_date'").get();
    if (existing) {
      await db.prepare("UPDATE settings SET setting_value = $1 WHERE setting_key = 'cycle_start_date'").run(start_date);
    } else {
      await db.prepare("INSERT INTO settings (setting_key, setting_value) VALUES ('cycle_start_date', $1)").run(start_date);
    }
    res.json({ success: true, start_date });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Rebuilds the public site.
 *
 * The marketing pages are pre-rendered during the build, so a game added
 * here is visible to visitors immediately but not to Google or ChatGPT
 * until the site is built again. This triggers that build.
 */
app.post('/api/admin/rebuild-site', adminProtect, async (req, res) => {
  const hook = require('./config/env').VERCEL_DEPLOY_HOOK_URL;
  if (!hook) {
    return res.status(503).json({
      error: 'Publishing is not set up yet. Add VERCEL_DEPLOY_HOOK_URL in Render.',
    });
  }

  try {
    const response = await fetch(hook, { method: 'POST' });
    if (!response.ok) throw new Error(`Vercel answered ${response.status}`);

    logAction(req.adminName, 'Website', 'Site Rebuild', 'Published latest changes',
      'Triggered a rebuild so the public pages pick up the current catalog.', 0, 'Website');

    res.json({ success: true, message: 'Publishing started. The site updates in a few minutes.' });
  } catch (err) {
    res.status(502).json({ error: `Could not start publishing: ${err.message}` });
  }
});

app.get('/api/health', (req, res) => res.json({
  status: 'OK',
  message: 'NLG Backend Running',
  timestamp: new Date().toISOString()
}));

app.post('/api/admin/reset-data', superProtect, async (req, res) => {
  const { confirm_token } = req.body;
  if (confirm_token !== 'RESET_ALL_DATA') {
    return res.status(400).json({ error: 'Invalid confirmation token' });
  }
  try {
    // Ordered so that child rows go before the rows they reference,
    // otherwise the foreign keys reject the delete.
    const tables = [
      'payments', 'debts', 'income', 'expenses',
      'game_ratings', 'platform_ratings',
      'archive_financials', 'archive_events', 'finance_logs', 'audit_logs',
      'events', 'clients'
    ];
    const clearAll = db.transaction(async () => {
      for (const table of tables) {
        await db.exec(`DELETE FROM ${table}`);
      }
    });
    await clearAll();
    res.json({ success: true, message: 'All data has been cleared successfully' });
  } catch (err) {
    console.error('Reset error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.use('*', (req, res) => res.status(404).json({ error: 'Route not found' }));

const PORT = process.env.PORT || 5000;

// Additive, idempotent migrations run on every start. Each one only adds
// a column or a table, so running it against a database that already has
// it does nothing.
const MIGRATIONS = [
  ['audit_logs.hidden', 'ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS hidden BOOLEAN DEFAULT FALSE'],
  // Describes the product photos for Google Images and screen readers.
  ['products.alt_text', "ALTER TABLE products ADD COLUMN IF NOT EXISTS alt_text TEXT DEFAULT ''"],
  // Case studies: how many people attended, and which games were used.
  ['events.attendance', 'ALTER TABLE events ADD COLUMN IF NOT EXISTS attendance INTEGER'],
  // The place name shown publicly. The internal location field is free text
  // that can name a client or a school, so it is never published as is.
  ['events.case_study_place', "ALTER TABLE events ADD COLUMN IF NOT EXISTS case_study_place TEXT DEFAULT ''"],
  ['event_games', `CREATE TABLE IF NOT EXISTS event_games (
      event_id BIGINT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
      product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      PRIMARY KEY (event_id, product_id)
    )`],
];

const initDB = async () => {
  for (const [name, sql] of MIGRATIONS) {
    try {
      await db.exec(sql);
      console.log(`✅ DB migration: ${name} ready`);
    } catch (e) {
      console.error(`❌ DB migration ${name}:`, e.message);
    }
  }
};

// Run the migrations once per server start (or per serverless cold start).
initDB().catch((e) => console.error('DB init failed:', e.message));

// Locally `npm start` runs a normal server; on Vercel, api/index.js imports the app.
if (require.main === module) {
  app.listen(PORT, () => console.log(`🚀 NLG Backend running on http://localhost:${PORT}`));
}

module.exports = app;
