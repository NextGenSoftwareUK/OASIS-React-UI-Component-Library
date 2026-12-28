// The demo app's one WEB4 address. It sends passwords there, so only our own public demo may default to our live
// server: every other build (dev, staging, self-hosted) must set VITE_API_URL, and without it calls its own origin.
export const LIVE_DEMO_HOST = 'react.oportal.oasisomniverse.one';
export const LIVE_API_URL = 'https://api.oasisweb4.one/api';

export function resolveApiUrl(configured, location) {
    if (configured) return configured.replace(/\/+$/, '');
    if (location?.hostname === LIVE_DEMO_HOST) return LIVE_API_URL;
    return `${location?.origin ?? ''}/api`;
}
