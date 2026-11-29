/**
 * India Digital Personal Data Protection Act, 2023 (DPDP Act) Consent Manager.
 * - Non-essential processing (analytics, marketing) is OFF by default until explicit consent.
 * - Withdrawal is as simple as granting consent and immediately revokes analytics cookies.
 */

const STORAGE_KEY = 'karuna_dpdp_consent_v1';
const CONSENT_VERSION = '2026-11';

export const DEFAULT_CONSENT = {
  version: CONSENT_VERSION,
  decided: false,
  necessary: true,
  analytics: false,
  marketing: false,
  updatedAt: null,
};

export const getConsentState = () => {
  if (typeof window === 'undefined') return { ...DEFAULT_CONSENT };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CONSENT };
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== CONSENT_VERSION) {
      return { ...DEFAULT_CONSENT };
    }
    return {
      version: CONSENT_VERSION,
      decided: Boolean(parsed.decided),
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: parsed.updatedAt || null,
    };
  } catch {
    return { ...DEFAULT_CONSENT };
  }
};

export const hasAnalyticsConsent = () => {
  const state = getConsentState();
  return state.decided && state.analytics === true;
};

const clearAnalyticsCookies = () => {
  if (typeof document === 'undefined') return;
  const cookieNames = ['_clck', '_clsk', 'CLID', 'ANONCHK', 'MR', 'MUID', 'SM'];
  const host = window.location.hostname;
  const domains = [host, `.${host}`];
  const parts = host.split('.');
  if (parts.length >= 2) {
    domains.push(`.${parts.slice(-2).join('.')}`);
  }
  cookieNames.forEach((name) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
    });
  });
};

export const saveConsentState = ({ analytics = false, marketing = false }) => {
  const next = {
    version: CONSENT_VERSION,
    decided: true,
    necessary: true,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota / private mode errors
  }

  if (typeof window !== 'undefined') {
    if (!next.analytics) {
      try {
        if (typeof window.clarity === 'function') {
          window.clarity('consent', false);
        }
      } catch {
        // ignore
      }
      clearAnalyticsCookies();
    }
    window.dispatchEvent(new CustomEvent('karuna:dpdp-consent-changed', { detail: next }));
  }

  return next;
};
