import posthog from 'posthog-js';

// Public, write-only project token: it is meant to ship in the browser bundle.
const POSTHOG_KEY = 'phc_wPgWEWZhdiHNQxUXAckxddDnWqbvDmpbcPFS4JL6zKCk';
const PRODUCTION_HOST = 'nlgarcadesforevents.vercel.app';

/**
 * Visitor analytics, on the live site only, so localhost, preview deploys and
 * the pre-render step never send events.
 *
 * Nothing is written to cookies or localStorage (the site tells visitors it
 * uses no tracking cookies), and sessions are not recorded.
 */
export function initAnalytics() {
  if (window.location.hostname !== PRODUCTION_HOST) return;

  posthog.init(POSTHOG_KEY, {
    api_host: 'https://us.i.posthog.com',
    persistence: 'memory',
    person_profiles: 'identified_only',
    capture_pageview: 'history_change',
    capture_exceptions: true,
    disable_session_recording: true,
  });
}
