import React from 'react';
import './Footer.css';

const Footer = () => {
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
                    <h4>Explore</h4>
                    <ul>
                        <li><a href="#rooms">Rooms &amp; Suites</a></li>
                        <li><a href="#experiences">Amenities</a></li>
                        <li><a href="#varanasi-guide">Varanasi Guide</a></li>
                        <li><a href="#faq">FAQs</a></li>
                    </ul>
                </div>

                
                <div className="footer-col">
                    <h4>Information</h4>
                    <ul>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#careers">Careers</a></li>
                        <li><a href="#privacy">Privacy Policy</a></li>
                        <li><a href="#terms">Terms of Service</a></li>
                        
                    </ul>
                </div>

                
                <div className="footer-col">
                    <h4>Newsletter</h4>
                    <p>Subscribe for exclusive offers.</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Your email address" />
                        <button>Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} Karuna Villa. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
