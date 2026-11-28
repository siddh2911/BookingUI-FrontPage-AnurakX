import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import './LocaleSwitcher.css';

const LocaleSwitcher = () => {
  const {
    language,
    currency,
    currencySymbol,
    countryName,
    setLanguage,
    setCurrency,
    languages,
    currencies,
    t
  } = useLocale();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <div className="locale-switcher" ref={wrapRef}>
      <button
        type="button"
        className="locale-trigger"
        onClick={() => setOpen(prev => !prev)}
        aria-expanded={open}
        aria-label="Select language and currency"
      >
        <Globe size={15} />
        <span>{currentLang.short}</span>
        <span className="locale-sep">·</span>
        <span>{currencySymbol.trim()} {currency}</span>
        <ChevronDown size={14} className={`locale-caret ${open ? 'open' : ''}`} />
      </button>

      {open && (
        <div className="locale-dropdown" role="dialog" aria-label="Language and currency settings">
          {countryName && (
            <div className="locale-detected">
              {t.locale.detectedFor}: <strong>{countryName}</strong>
            </div>
          )}

          <div className="locale-group">
            <span className="locale-group-label">{t.locale.language}</span>
            <div className="locale-grid">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  type="button"
                  className={`locale-option ${language === lang.code ? 'active' : ''}`}
                  onClick={() => {
                    setLanguage(lang.code);
                    setOpen(false);
                  }}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="locale-divider" />

          <div className="locale-group">
            <span className="locale-group-label">{t.locale.currency}</span>
            <div className="locale-grid">
              {currencies.map(cur => (
                <button
                  key={cur.code}
                  type="button"
                  className={`locale-option ${currency === cur.code ? 'active' : ''}`}
                  onClick={() => {
                    setCurrency(cur.code);
                    setOpen(false);
                  }}
                >
                  {cur.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocaleSwitcher;
