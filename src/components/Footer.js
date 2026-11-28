import React from 'react';
import { useLocale } from '../context/LocaleContext';
import './Footer.css';

const Footer = () => {
    const { t } = useLocale();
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
                        <li><a href="#rooms">{t.footer.roomsSuites}</a></li>
                        <li><a href="#experiences">{t.footer.amenities}</a></li>
                        <li><a href="#varanasi-guide">{t.footer.varanasiGuide}</a></li>
                        <li><a href="#faq">{t.footer.faqs}</a></li>
                    </ul>
                </div>

                
                <div className="footer-col">
                    <h4>{t.footer.information}</h4>
                    <ul>
                        <li><a href="#about">{t.footer.aboutUs}</a></li>
                        <li><a href="#careers">{t.footer.careers}</a></li>
                        <li><a href="#privacy">{t.footer.privacy}</a></li>
                        <li><a href="#terms">{t.footer.terms}</a></li>
                        
                    </ul>
                </div>

                
                <div className="footer-col">
                    <h4>{t.footer.newsletter}</h4>
                    <p>{t.footer.newsletterDesc}</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder={t.footer.emailPlaceholder} />
                        <button>{t.footer.subscribe}</button>
                    </div>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} Karuna Villa. {t.footer.rights}</p>
            </div>
        </footer>
    );
};

export default Footer;
