import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../context/LocaleContext';
import { openDpdpPreferences } from './DpdpConsentBanner';
import './Footer.css';

const Footer = () => {
    const { t } = useLocale();
    const [email, setEmail] = useState('');
    const [newsletterConsent, setNewsletterConsent] = useState(false);
    const [newsletterMsg, setNewsletterMsg] = useState('');

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) {
            setNewsletterMsg('Please enter your email address.');
            return;
        }
        if (!newsletterConsent) {
            setNewsletterMsg('Please tick the DPDP consent box before subscribing.');
            return;
        }
        setNewsletterMsg('Thank you! Your consent has been recorded.');
        setEmail('');
        setNewsletterConsent(false);
    };

    return (
        <footer className="standard-footer" id="contact">
            <div className="container footer-content-grid">
                
                <div className="footer-col">
                    <h3 className="footer-logo">KARUNA VILLA</h3>
                    <p>VDA Colony, Phase-1,<br />Badalalpur, Varanasi, Uttar Pradesh 221002</p>
                    <p><a href="tel:+918953320940">+91 8953320940</a></p>
                    <p><a href="mailto:karunavillastay@gmail.com">karunavillastay@gmail.com</a></p>
                </div>

                
                <div className="footer-col">
                    <h4>{t.footer.explore}</h4>
                    <ul>
                        <li><a href="/#rooms">{t.footer.roomsSuites}</a></li>
                        <li><a href="/#experiences">{t.footer.amenities}</a></li>
                        <li><a href="/#varanasi-guide">{t.footer.varanasiGuide}</a></li>
                        <li><a href="/#faq">{t.footer.faqs}</a></li>
                    </ul>
                </div>

                
                <div className="footer-col">
                    <h4>{t.footer.information}</h4>
                    <ul>
                        <li><a href="/#about">{t.footer.aboutUs}</a></li>
                        <li><Link to="/privacy">{t.footer.privacy} (DPDP)</Link></li>
                        <li>
                            <button
                                type="button"
                                onClick={openDpdpPreferences}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: 0,
                                    color: 'inherit',
                                    font: 'inherit',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                }}
                            >
                                Consent &amp; Data Rights
                            </button>
                        </li>
                        <li><Link to="/privacy#grievance">Grievance Officer</Link></li>
                    </ul>
                </div>

                
                <div className="footer-col">
                    <h4>{t.footer.newsletter}</h4>
                    <p>{t.footer.newsletterDesc}</p>
                    <form onSubmit={handleSubscribe}>
                        <div className="newsletter-form">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setNewsletterMsg('');
                                }}
                                placeholder={t.footer.emailPlaceholder}
                                aria-label="Email for newsletter"
                            />
                            <button type="submit">{t.footer.subscribe}</button>
                        </div>
                        <label
                            style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: 8,
                                marginTop: 10,
                                fontSize: 11.5,
                                lineHeight: 1.5,
                                opacity: 0.85,
                                cursor: 'pointer',
                            }}
                        >
                            <input
                                type="checkbox"
                                checked={newsletterConsent}
                                onChange={(e) => {
                                    setNewsletterConsent(e.target.checked);
                                    setNewsletterMsg('');
                                }}
                                style={{ marginTop: 3 }}
                            />
                            <span>
                                I consent to Karuna Villa using my email for seasonal offers under the{' '}
                                <Link to="/privacy" style={{ textDecoration: 'underline', color: '#d4af37' }}>
                                    DPDP Privacy Notice
                                </Link>{' '}
                                (withdraw anytime).
                            </span>
                        </label>
                        {newsletterMsg && (
                            <p style={{ marginTop: 8, fontSize: 12, color: '#d4af37' }} role="status">
                                {newsletterMsg}
                            </p>
                        )}
                    </form>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>
                    &copy; {new Date().getFullYear()} Karuna Villa. {t.footer.rights} ·{' '}
                    <Link to="/privacy" style={{ color: 'inherit', textDecoration: 'underline' }}>
                        DPDP Act 2023 Compliant
                    </Link>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
