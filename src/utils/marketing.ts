const EVENTS_URL = 'https://events.wheelium.app/events';
const SIGNUP_URL = 'https://events.wheelium.app/signup';

export type MarketingEvent = 'pageview' | 'waitlist_joined';

function referrerHost(): string {
  const ref = document.referrer;
  if (!ref) return '';
  try {
    const host = new URL(ref).hostname;
    return host === window.location.hostname ? '' : host;
  } catch {
    return '';
  }
}

export function track(event: MarketingEvent): void {
  if (typeof window === 'undefined' || !import.meta.env.PROD) return;
  try {
    fetch(EVENTS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, path: '/', campaign: '', referrer: referrerHost() }),
      keepalive: true,
      credentials: 'omit',
    }).catch(() => {});
  } catch {
    // ignore
  }
}

let pageviewSent = false;

export function trackPageview(): void {
  if (pageviewSent || typeof window === 'undefined') return;
  pageviewSent = true;
  track('pageview');
}

export async function joinWaitlist(email: string): Promise<boolean> {
  try {
    const res = await fetch(SIGNUP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        consent: true,
        consent_version: 'waitlist-2026-12',
        list: 'waitlist',
      }),
      credentials: 'omit',
    });
    return res.ok;
  } catch {
    return false;
  }
}
