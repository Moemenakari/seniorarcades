/**
 * ============================================================
 * ENVIRONMENT VALIDATION
 * ============================================================
 * Loads .env and verifies every secret the app needs is present.
 * There are deliberately no fallback values: a missing secret
 * stops the process instead of silently running on a known
 * default that anyone could guess.
 * ============================================================
 */

require('dotenv').config();

const REQUIRED = {
  DATABASE_URL: 'PostgreSQL connection string (Neon).',
  JWT_SECRET: 'Signing key for session tokens. Use a long random string.',
};

// Needed only for admin image uploads. Without them the public site and the
// rest of the API keep working; the upload route answers 503 instead.
const OPTIONAL = ['IMAGEKIT_PUBLIC_KEY', 'IMAGEKIT_PRIVATE_KEY', 'IMAGEKIT_URL_ENDPOINT'];
const missingOptional = OPTIONAL.filter((key) => !String(process.env[key] || '').trim());
if (missingOptional.length) {
  console.warn(`⚠️  Image uploads disabled, missing: ${missingOptional.join(', ')}`);
}

const missing = Object.keys(REQUIRED).filter((key) => !String(process.env[key] || '').trim());

if (missing.length) {
  console.error('\n❌ Cannot start: required environment variables are missing.\n');
  missing.forEach((key) => console.error(`   ${key}  —  ${REQUIRED[key]}`));
  console.error('\n   Local:      set them in backend/.env  (see backend/.env.example)');
  console.error('   Production: set them in the Vercel project → Settings → Environment Variables\n');
  throw new Error(`Missing environment variables: ${missing.join(', ')}`);
}

module.exports = {
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  IMAGEKIT_PUBLIC_KEY: process.env.IMAGEKIT_PUBLIC_KEY,
  IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY,
  IMAGEKIT_URL_ENDPOINT: process.env.IMAGEKIT_URL_ENDPOINT,

  // Optional. Vercel deploy hook used by the "publish" button in the admin.
  // Pages are pre-rendered at build time, so catalog changes only reach
  // search engines after a rebuild. Without this the button reports that
  // the feature is not configured; nothing else is affected.
  VERCEL_DEPLOY_HOOK_URL: process.env.VERCEL_DEPLOY_HOOK_URL || '',
};
