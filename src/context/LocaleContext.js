import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  SUPPORTED_LANGUAGES,
  SUPPORTED_CURRENCIES,
  FALLBACK_RATES_FROM_INR,
  translations
} from '../data/translations';

const PREFS_STORAGE_KEY = 'karuna_locale_prefs_v1';
const RATES_STORAGE_KEY = 'karuna_fx_rates_v1';
const GEO_SESSION_KEY = 'karuna_geo_country_v1';
const RATES_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const COUNTRY_DEFAULTS = {
  IN: { currency: 'INR', language: 'en', name: 'India' },
  US: { currency: 'USD', language: 'en', name: 'United States' },
  GB: { currency: 'GBP', language: 'en', name: 'United Kingdom' },
  CA: { currency: 'CAD', language: 'en', name: 'Canada' },
  AU: { currency: 'AUD', language: 'en', name: 'Australia' },
  AE: { currency: 'AED', language: 'en', name: 'UAE' },
  JP: { currency: 'JPY', language: 'ja', name: 'Japan' },
  FR: { currency: 'EUR', language: 'fr', name: 'France' },
  BE: { currency: 'EUR', language: 'fr', name: 'Belgium' },
  DE: { currency: 'EUR', language: 'de', name: 'Germany' },
  AT: { currency: 'EUR', language: 'de', name: 'Austria' },
  CH: { currency: 'EUR', language: 'de', name: 'Switzerland' },
  ES: { currency: 'EUR', language: 'es', name: 'Spain' },
  MX: { currency: 'USD', language: 'es', name: 'Mexico' },
  AR: { currency: 'USD', language: 'es', name: 'Argentina' },
  CO: { currency: 'USD', language: 'es', name: 'Colombia' },
  IT: { currency: 'EUR', language: 'en', name: 'Italy' },
  NL: { currency: 'EUR', language: 'en', name: 'Netherlands' },
  PT: { currency: 'EUR', language: 'en', name: 'Portugal' },
  IE: { currency: 'EUR', language: 'en', name: 'Ireland' },
  SG: { currency: 'USD', language: 'en', name: 'Singapore' }
};

function inferInitialLocale() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_STORAGE_KEY) || 'null');
    if (saved && saved.language && saved.currency) {
      return {
        language: saved.language,
        currency: saved.currency,
        countryName: saved.countryName || '',
        isManual: true
      };
    }
  } catch (_) {}

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const navLang = (navigator.language || 'en').toLowerCase();
  const baseLang = navLang.split('-')[0];

  let countryCode = 'IN';
  if (tz.startsWith('Asia/Kolkata') || tz.startsWith('Asia/Calcutta')) countryCode = 'IN';
  else if (tz.startsWith('America/Toronto') || tz.startsWith('America/Vancouver')) countryCode = 'CA';
  else if (tz.startsWith('America/Mexico')) countryCode = 'MX';
  else if (tz.startsWith('America/')) countryCode = 'US';
  else if (tz === 'Europe/London') countryCode = 'GB';
  else if (tz === 'Europe/Paris') countryCode = 'FR';
  else if (tz === 'Europe/Berlin' || tz === 'Europe/Vienna' || tz === 'Europe/Zurich') countryCode = 'DE';
  else if (tz === 'Europe/Madrid') countryCode = 'ES';
  else if (tz.startsWith('Europe/')) countryCode = 'DE';
  else if (tz === 'Asia/Tokyo') countryCode = 'JP';
  else if (tz === 'Asia/Dubai') countryCode = 'AE';
  else if (tz.startsWith('Australia/')) countryCode = 'AU';

  const mapped = COUNTRY_DEFAULTS[countryCode] || { currency: 'USD', language: 'en', name: '' };
  const supportedLangCodes = SUPPORTED_LANGUAGES.map(l => l.code);
  const resolvedLang =
    countryCode === 'IN' && baseLang === 'hi'
      ? 'hi'
      : supportedLangCodes.includes(baseLang) && countryCode !== 'IN'
        ? baseLang
        : mapped.language;

  return {
    language: resolvedLang,
    currency: mapped.currency,
    countryName: mapped.name,
    isManual: false
  };
}

function getCachedRates() {
  try {
    const raw = JSON.parse(localStorage.getItem(RATES_STORAGE_KEY) || 'null');
    if (raw && raw.rates && Date.now() - raw.ts < RATES_TTL_MS) {
      return raw.rates;
    }
  } catch (_) {}
  return null;
}

const LocaleContext = createContext(null);

export const LocaleProvider = ({ children }) => {
  const initial = useMemo(() => inferInitialLocale(), []);
  const [language, setLanguageState] = useState(initial.language);
  const [currency, setCurrencyState] = useState(initial.currency);
  const [countryName, setCountryName] = useState(initial.countryName);
  const [isManual, setIsManual] = useState(initial.isManual);
  const [rates, setRates] = useState(() => getCachedRates() || FALLBACK_RATES_FROM_INR);

  // Sync <html lang="...">
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Fetch live INR exchange rates (cached 12h)
  useEffect(() => {
    if (getCachedRates()) return;
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/INR')
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (!cancelled && data && data.rates) {
          const picked = { INR: 1 };
          SUPPORTED_CURRENCIES.forEach(c => {
            picked[c.code] = data.rates[c.code] || FALLBACK_RATES_FROM_INR[c.code];
          });
          setRates(picked);
          try {
            localStorage.setItem(RATES_STORAGE_KEY, JSON.stringify({ ts: Date.now(), rates: picked }));
          } catch (_) {}
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  // Refine location via IP geolocation if user hasn't manually chosen
  useEffect(() => {
    if (isManual) return;
    let cancelled = false;

    const applyCountry = (code, name) => {
      if (cancelled || !code) return;
      const upper = String(code).toUpperCase();
      const mapped = COUNTRY_DEFAULTS[upper] || { currency: 'USD', language: 'en', name: name || upper };
      const navBase = (navigator.language || 'en').toLowerCase().split('-')[0];
      const nextLang = upper === 'IN' && navBase === 'hi' ? 'hi' : mapped.language;
      setCurrencyState(mapped.currency);
      setLanguageState(nextLang);
      setCountryName(name || mapped.name || upper);
    };

    try {
      const cachedGeo = JSON.parse(sessionStorage.getItem(GEO_SESSION_KEY) || 'null');
      if (cachedGeo && cachedGeo.countryCode) {
        applyCountry(cachedGeo.countryCode, cachedGeo.countryName);
        return;
      }
    } catch (_) {}

    fetch('https://ipwho.is/?fields=success,country_code,country')
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && data.success && data.country_code) {
          try {
            sessionStorage.setItem(
              GEO_SESSION_KEY,
              JSON.stringify({ countryCode: data.country_code, countryName: data.country })
            );
          } catch (_) {}
          applyCountry(data.country_code, data.country);
          return;
        }
        return fetch('https://get.geojs.io/v1/ip/country.json')
          .then(r => (r.ok ? r.json() : null))
          .then(geo => {
            if (geo && geo.country) {
              try {
                sessionStorage.setItem(
                  GEO_SESSION_KEY,
                  JSON.stringify({ countryCode: geo.country, countryName: geo.name })
                );
              } catch (_) {}
              applyCountry(geo.country, geo.name);
            }
          });
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [isManual]);

  const setLanguage = useCallback((nextLang) => {
    setLanguageState(nextLang);
    setIsManual(true);
    try {
      const prev = JSON.parse(localStorage.getItem(PREFS_STORAGE_KEY) || '{}');
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ ...prev, language: nextLang, currency }));
    } catch (_) {}
  }, [currency]);

  const setCurrency = useCallback((nextCurrency) => {
    setCurrencyState(nextCurrency);
    setIsManual(true);
    try {
      const prev = JSON.parse(localStorage.getItem(PREFS_STORAGE_KEY) || '{}');
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ ...prev, language, currency: nextCurrency }));
    } catch (_) {}
  }, [language]);

  const convertFromINR = useCallback((amountInr) => {
    const numeric = typeof amountInr === 'number'
      ? amountInr
      : parseFloat(String(amountInr || 0).replace(/,/g, ''));
    if (!Number.isFinite(numeric)) return 0;
    const rate = rates[currency] ?? FALLBACK_RATES_FROM_INR[currency] ?? 1;
    const converted = numeric * rate;
    return Math.round(converted);
  }, [currency, rates]);

  const currencySymbol = useMemo(() => {
    const found = SUPPORTED_CURRENCIES.find(c => c.code === currency);
    return found ? found.symbol : '₹';
  }, [currency]);

  const formatPrice = useCallback((amountInr) => {
    const converted = convertFromINR(amountInr);
    try {
      return new Intl.NumberFormat(language === 'hi' ? 'en-IN' : language, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0
      }).format(converted);
    } catch (_) {
      return `${currencySymbol}${converted.toLocaleString()}`;
    }
  }, [convertFromINR, currency, currencySymbol, language]);

  const t = useMemo(() => translations[language] || translations.en, [language]);

  const value = useMemo(() => ({
    language,
    currency,
    currencySymbol,
    countryName,
    setLanguage,
    setCurrency,
    convertFromINR,
    formatPrice,
    t,
    languages: SUPPORTED_LANGUAGES,
    currencies: SUPPORTED_CURRENCIES
  }), [language, currency, currencySymbol, countryName, setLanguage, setCurrency, convertFromINR, formatPrice, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export const useLocale = () => {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return ctx;
};
