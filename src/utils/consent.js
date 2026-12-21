import { useEffect, useState } from 'react';

// Helpers for gating third-party code behind the visitor's Cookiebot choice.
// Categories are Cookiebot's: 'preferences', 'statistics', 'marketing'.
// Everything fails closed: no Cookiebot (blocked, not yet loaded) means no consent.

const EVENTS = ['CookiebotOnConsentReady', 'CookiebotOnAccept', 'CookiebotOnDecline'];

export function hasConsent(category) {
  if (typeof window === 'undefined') return false;
  // The dev config does not load Cookiebot, so local `yarn start` shows everything.
  if (process.env.NODE_ENV !== 'production') return true;
  return Boolean(window.Cookiebot && window.Cookiebot.consent && window.Cookiebot.consent[category]);
}

// Calls `callback(true|false)` now and again whenever the visitor changes their choice.
// Returns an unsubscribe function.
export function watchConsent(category, callback) {
  if (typeof window === 'undefined') return () => {};
  const update = () => callback(hasConsent(category));
  update();
  EVENTS.forEach((name) => window.addEventListener(name, update));
  return () => EVENTS.forEach((name) => window.removeEventListener(name, update));
}

export function useConsent(category) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => watchConsent(category, setAllowed), [category]);
  return allowed;
}

export function openConsentSettings() {
  if (typeof window !== 'undefined' && window.Cookiebot) {
    window.Cookiebot.renew();
  }
}
