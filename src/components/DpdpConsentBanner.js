import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getConsentState, saveConsentState } from '../services/dpdpConsent';
import { initClarity } from '../services/clarity';
import { useLocale } from '../context/LocaleContext';
import './DpdpConsentBanner.css';

const COPY = {
  en: {
    eyebrow: 'India DPDP Act, 2023 · Data Notice',
    title: 'Your Privacy & Personal Data Choices',
    desc: 'Karuna Villa uses essential storage for language, currency, and booking availability. With your explicit consent, we also use Microsoft Clarity usage analytics to improve guest experience. You may accept, reject non-essential processing, or withdraw consent anytime.',
    privacyLink: 'Read DPDP Privacy Notice & Rights',
    acceptAll: 'Accept All',
    rejectAll: 'Reject Non-Essential',
    manage: 'Manage Preferences',
    modalTitle: 'Consent & Data Preferences',
    modalIntro: 'Under the Digital Personal Data Protection Act, 2023 (India), you have full control over non-essential personal data processing. Non-essential categories remain off unless you opt in.',
    necessaryTitle: 'Strictly Necessary (Booking & Site Preferences)',
    necessaryDesc: 'Required to remember your selected language, currency, availability dates, and consent choices. Cannot be disabled.',
    alwaysOn: 'Always Active',
    analyticsTitle: 'Usage Analytics (Microsoft Clarity)',
    analyticsDesc: 'Helps us understand page usability and improve direct booking flows. Disabled unless you explicitly opt in; withdrawing immediately clears analytics cookies.',
    marketingTitle: 'Seasonal Offers & Newsletter Updates',
    marketingDesc: 'Permits Karuna Villa to send occasional Varanasi festival stay offers when you provide your email.',
    saveChoices: 'Save Preferences',
  },
  hi: {
    eyebrow: 'भारत DPDP अधिनियम, 2023 · डेटा सूचना',
    title: 'आपकी गोपनीयता और व्यक्तिगत डेटा विकल्प',
    desc: 'करुणा विला भाषा, मुद्रा और बुकिंग उपलब्धता के लिए आवश्यक स्टोरेज का उपयोग करता है। आपकी स्पष्ट सहमति से ही हम वेबसाइट सुधार हेतु Microsoft Clarity एनालिटिक्स चलाते हैं। आप कभी भी सहमति अस्वीकार या वापस ले सकते हैं।',
    privacyLink: 'DPDP गोपनीयता सूचना और अधिकार पढ़ें',
    acceptAll: 'सभी स्वीकार करें',
    rejectAll: 'गैर-आवश्यक अस्वीकार करें',
    manage: 'पसंद प्रबंधित करें',
    modalTitle: 'सहमति और डेटा प्राथमिकताएँ',
    modalIntro: 'डिजिटल पर्सनल डेटा प्रोटेक्शन एक्ट, 2023 (भारत) के तहत गैर-आवश्यक डेटा प्रोसेसिंग पर आपका पूरा नियंत्रण है।',
    necessaryTitle: 'अत्यंत आवश्यक (बुकिंग और साइट प्राथमिकताएँ)',
    necessaryDesc: 'आपकी भाषा, मुद्रा, तारीख़ें और सहमति विकल्प सुरक्षित रखने के लिए आवश्यक।',
    alwaysOn: 'हमेशा सक्रिय',
    analyticsTitle: 'उपयोग एनालिटिक्स (Microsoft Clarity)',
    analyticsDesc: 'वेबसाइट अनुभव सुधारने में मदद करता है। केवल आपकी स्पष्ट अनुमति से ही सक्रिय होगा।',
    marketingTitle: 'त्योहार ऑफ़र और न्यूज़लेटर',
    marketingDesc: 'ईमेल देने पर करुणा विला के मौसमी और त्योहार ऑफ़र प्राप्त करने की अनुमति।',
    saveChoices: 'प्राथमिकताएँ सहेजें',
  },
};

export const openDpdpPreferences = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('karuna:open-dpdp-preferences'));
  }
};

const DpdpConsentBanner = () => {
  const { language } = useLocale();
  const copy = language === 'hi' ? COPY.hi : COPY.en;

  const [consent, setConsent] = useState(() => getConsentState());
  const [showModal, setShowModal] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(() => getConsentState().analytics);
  const [draftMarketing, setDraftMarketing] = useState(() => getConsentState().marketing);

  useEffect(() => {
    if (consent.decided && consent.analytics) {
      initClarity();
    }
  }, [consent.decided, consent.analytics]);

  useEffect(() => {
    const handleOpen = () => {
      const latest = getConsentState();
      setConsent(latest);
      setDraftAnalytics(latest.analytics);
      setDraftMarketing(latest.marketing);
      setShowModal(true);
    };
    window.addEventListener('karuna:open-dpdp-preferences', handleOpen);
    return () => window.removeEventListener('karuna:open-dpdp-preferences', handleOpen);
  }, []);

  const applyAndSave = (analytics, marketing) => {
    const saved = saveConsentState({ analytics, marketing });
    setConsent(saved);
    setDraftAnalytics(saved.analytics);
    setDraftMarketing(saved.marketing);
    setShowModal(false);
    if (saved.analytics) {
      initClarity();
    }
  };

  return (
    <>
      {!consent.decided && !showModal && (
        <aside className="dpdp-banner" role="region" aria-label="DPDP Data Protection Notice">
          <div className="dpdp-banner-inner">
            <div className="dpdp-banner-copy">
              <span className="dpdp-eyebrow">{copy.eyebrow}</span>
              <h3 className="dpdp-banner-title">{copy.title}</h3>
              <p className="dpdp-banner-text">
                {copy.desc}{' '}
                <Link to="/privacy" className="dpdp-link">
                  {copy.privacyLink}
                </Link>
              </p>
            </div>
            <div className="dpdp-actions">
              <button
                type="button"
                className="dpdp-btn dpdp-btn-secondary"
                onClick={() => applyAndSave(false, false)}
              >
                {copy.rejectAll}
              </button>
              <button
                type="button"
                className="dpdp-btn dpdp-btn-ghost"
                onClick={() => setShowModal(true)}
              >
                {copy.manage}
              </button>
              <button
                type="button"
                className="dpdp-btn dpdp-btn-primary"
                onClick={() => applyAndSave(true, true)}
              >
                {copy.acceptAll}
              </button>
            </div>
          </div>
        </aside>
      )}

      {showModal && (
        <div
          className="dpdp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={copy.modalTitle}
          onClick={() => setShowModal(false)}
        >
          <div className="dpdp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dpdp-modal-header">
              <div>
                <span className="dpdp-eyebrow" style={{ color: '#9a7714' }}>
                  {copy.eyebrow}
                </span>
                <h3>{copy.modalTitle}</h3>
              </div>
              <button
                type="button"
                className="dpdp-close-btn"
                aria-label="Close consent preferences"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <div className="dpdp-modal-body">
              <p className="dpdp-modal-intro">
                {copy.modalIntro}{' '}
                <Link
                  to="/privacy"
                  onClick={() => setShowModal(false)}
                  style={{ color: '#9a7714', fontWeight: 600 }}
                >
                  {copy.privacyLink}
                </Link>
              </p>

              <div className="dpdp-category">
                <div>
                  <h4>{copy.necessaryTitle}</h4>
                  <p>{copy.necessaryDesc}</p>
                </div>
                <span className="dpdp-always-on">{copy.alwaysOn}</span>
              </div>

              <div className="dpdp-category">
                <div>
                  <h4>{copy.analyticsTitle}</h4>
                  <p>{copy.analyticsDesc}</p>
                </div>
                <label className="dpdp-toggle" aria-label={copy.analyticsTitle}>
                  <input
                    type="checkbox"
                    checked={draftAnalytics}
                    onChange={(e) => setDraftAnalytics(e.target.checked)}
                  />
                  <span className="dpdp-slider" />
                </label>
              </div>

              <div className="dpdp-category">
                <div>
                  <h4>{copy.marketingTitle}</h4>
                  <p>{copy.marketingDesc}</p>
                </div>
                <label className="dpdp-toggle" aria-label={copy.marketingTitle}>
                  <input
                    type="checkbox"
                    checked={draftMarketing}
                    onChange={(e) => setDraftMarketing(e.target.checked)}
                  />
                  <span className="dpdp-slider" />
                </label>
              </div>
            </div>

            <div className="dpdp-modal-footer">
              <button
                type="button"
                className="dpdp-btn dpdp-btn-secondary"
                onClick={() => applyAndSave(false, false)}
              >
                {copy.rejectAll}
              </button>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className="dpdp-btn dpdp-btn-primary"
                  onClick={() => applyAndSave(draftAnalytics, draftMarketing)}
                >
                  {copy.saveChoices}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DpdpConsentBanner;
