import { inject, type BeforeSendEvent } from '@vercel/analytics';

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
  inject({ beforeSend: publicPageOnly });
}
