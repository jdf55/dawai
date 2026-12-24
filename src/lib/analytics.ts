import { inject, pageview, type BeforeSendEvent } from '@vercel/analytics';

/** The only pages we count. Everything behind sign-in is health-related, so it is never reported. */
const PUBLIC_PAGES = new Set(['/', '/privacy', '/terms']);

/** Drops in-app pages, and strips the query and hash (they can carry sign-in codes). */
export function publicPageOnly(event: BeforeSendEvent): BeforeSendEvent | null {
  let url: URL;
  try { url = new URL(event.url); } catch { return null; }
  if (!PUBLIC_PAGES.has(url.pathname)) return null;
  return { ...event, url: url.origin + url.pathname };
}

export function startAnalytics() {
  // Pages report themselves: automatic tracking misses visitors redirected from /today to the landing page.
  inject({ beforeSend: publicPageOnly, disableAutoTrack: true });
}

/** Called by a public page when it is actually shown. */
export function countPublicPage(path: '/' | '/privacy' | '/terms') {
  pageview({ path, route: path });
}
