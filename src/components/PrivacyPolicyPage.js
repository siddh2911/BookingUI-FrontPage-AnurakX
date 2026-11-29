import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { openDpdpPreferences } from './DpdpConsentBanner';
import './PrivacyPolicyPage.css';

const PrivacyPolicyPage = () => {
  const [reqType, setReqType] = useState('Access Summary of My Personal Data');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleRightsSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[DPDP Act Request] ${reqType} - ${fullName}`);
    const body = encodeURIComponent(
      `Data Principal Name: ${fullName}\nRegistered Email / Phone: ${contact}\nRequest Type: ${reqType}\nDetails:\n${details || 'Please process my request under the DPDP Act, 2023.'}`
    );
    window.location.href = `mailto:karunavillastay@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="dpdp-page">
      <div className="dpdp-page-container">
        <div className="dpdp-page-header">
          <span className="dpdp-page-eyebrow">Digital Personal Data Protection Act, 2023 (India)</span>
          <h1 className="dpdp-page-title">Privacy Notice &amp; Data Principal Rights</h1>
          <div className="dpdp-page-line" />
          <p className="dpdp-page-meta">
            Effective Date: November 29, 2026 · Data Fiduciary: Karuna Villa, Varanasi, India
          </p>
        </div>

        <section className="dpdp-card">
          <h2>1. Who We Are (Data Fiduciary)</h2>
          <p>
            <strong>Karuna Villa</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) acts as the{' '}
            <strong>Data Fiduciary</strong> under India&apos;s Digital Personal Data Protection Act, 2023
            (&ldquo;DPDP Act&rdquo;) for personal data collected via <strong>karunavillas.com</strong>, direct
            reservations, WhatsApp/phone inquiries, and in-house guest services.
          </p>
          <p style={{ marginTop: 10 }}>
            <strong>Address:</strong> VDA Colony, Phase-1, Badalalpur, Varanasi, Uttar Pradesh 221002, India
            <br />
            <strong>Email:</strong> karunavillastay@gmail.com &nbsp;|&nbsp; <strong>Phone:</strong> +91 8953320940
          </p>
        </section>

        <section className="dpdp-card">
          <h2>2. Itemized Personal Data We Collect &amp; Purpose (Section 5)</h2>
          <p>We collect only the minimum personal data strictly required for the stated purpose:</p>
          <div className="dpdp-table-wrap">
            <table className="dpdp-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Data Collected</th>
                  <th>Specified Purpose</th>
                  <th>Lawful Basis (DPDP Act)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Reservations &amp; Stays</strong></td>
                  <td>Full name, phone number, email address, stay dates, guest count, room preferences</td>
                  <td>Confirming and fulfilling your stay, check-in coordination, invoices/folios, and guest support</td>
                  <td>Consent (Sec. 6) &amp; Voluntary Provision for Stay Fulfillment (Sec. 7(a))</td>
                </tr>
                <tr>
                  <td><strong>Check-in Identity Verification</strong></td>
                  <td>Government-issued photo ID (Aadhaar/Passport/Driving Licence) collected at check-in</td>
                  <td>Mandatory local guest register and police/Form-C verification under applicable Indian hospitality laws</td>
                  <td>Legal Obligation (Sec. 7(b))</td>
                </tr>
                <tr>
                  <td><strong>In-Room Dining &amp; Support</strong></td>
                  <td>Room number, order items, dietary preferences</td>
                  <td>Preparing and delivering in-room meals and billing to your stay folio</td>
                  <td>Voluntary Provision / Stay Fulfillment (Sec. 7(a))</td>
                </tr>
                <tr>
                  <td><strong>Website Analytics (Optional)</strong></td>
                  <td>Pseudonymous session usability signals via Microsoft Clarity</td>
                  <td>Improving website usability and booking experience</td>
                  <td>Explicit Opt-In Consent Only (Sec. 6) — OFF by default</td>
                </tr>
                <tr>
                  <td><strong>Newsletter / Offers (Optional)</strong></td>
                  <td>Email address</td>
                  <td>Sending seasonal Varanasi stay offers and updates</td>
                  <td>Explicit Opt-In Consent Only (Sec. 6)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="dpdp-card">
          <h2>3. Your Rights as a Data Principal (Sections 11–14)</h2>
          <ul>
            <li><strong>Right to Access (Sec. 11):</strong> Request a summary of your personal data processed by Karuna Villa and the identities of any data processors with whom it has been shared.</li>
            <li><strong>Right to Correction &amp; Erasure (Sec. 12):</strong> Request correction of inaccurate data or erasure of personal data no longer required for its specified purpose or statutory compliance.</li>
            <li><strong>Right to Withdraw Consent (Sec. 6(4)):</strong> Withdraw consent for analytics or marketing at any time with the same ease as giving consent.</li>
            <li><strong>Right to Grievance Redressal (Sec. 13):</strong> Contact our Grievance Officer below for prompt resolution before approaching the Data Protection Board of India.</li>
            <li><strong>Right to Nominate (Sec. 14):</strong> Nominate another individual to exercise your DPDP rights in the event of death or incapacity.</li>
          </ul>
          <div className="dpdp-rights-actions">
            <button
              type="button"
              className="dpdp-btn dpdp-btn-primary"
              onClick={openDpdpPreferences}
            >
              Manage / Withdraw Consent
            </button>
            <Link to="/" className="dpdp-btn dpdp-btn-secondary" style={{ textDecoration: 'none', color: '#0f172a', background: '#f1f5f9', borderColor: '#cbd5e1' }}>
              ← Back to Karuna Villa
            </Link>
          </div>
        </section>

        <section className="dpdp-card">
          <h2>4. Data Retention, Security &amp; Children&apos;s Privacy</h2>
          <ul>
            <li><strong>Security Safeguards (Sec. 8(5)):</strong> Our website and booking systems are protected with HTTPS/TLS encryption, Web Application Firewall (WAF) protection, strict role-based access control, and audit logging.</li>
            <li><strong>Retention &amp; Erasure (Sec. 8(7)):</strong> Personal data is erased once the stay purpose is fulfilled, except where retention is mandated by Indian tax, accounting, or local guest-register laws.</li>
            <li><strong>Children&apos;s Data (Sec. 9):</strong> We do not knowingly collect personal data from individuals under 18 years of age without verifiable parental or guardian consent, nor do we engage in behavioral tracking of minors.</li>
          </ul>
        </section>

        <section className="dpdp-card" id="grievance">
          <h2>5. Grievance Officer &amp; Data Rights Request</h2>
          <p>
            To exercise any DPDP Act right or raise a privacy grievance, contact our designated{' '}
            <strong>Grievance Officer</strong>:
          </p>
          <p style={{ marginTop: 8 }}>
            <strong>Grievance Officer — Karuna Villa</strong>
            <br />
            Email: <a href="mailto:karunavillastay@gmail.com">karunavillastay@gmail.com</a> · Phone:{' '}
            <a href="tel:+918953320940">+91 8953320940</a>
            <br />
            We acknowledge requests within <strong>72 hours</strong> and resolve grievances within the statutory
            timeline under the DPDP Act, 2023. If unresolved, you have the right to lodge a complaint with the{' '}
            <strong>Data Protection Board of India</strong>.
          </p>

          <form className="dpdp-form" onSubmit={handleRightsSubmit}>
            <div>
              <label htmlFor="dpdp-name">Full Name</label>
              <input
                id="dpdp-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
              />
            </div>
            <div>
              <label htmlFor="dpdp-contact">Registered Email or Phone</label>
              <input
                id="dpdp-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Email or mobile used for booking"
              />
            </div>
            <div className="dpdp-form-full">
              <label htmlFor="dpdp-type">Request Type</label>
              <select
                id="dpdp-type"
                value={reqType}
                onChange={(e) => setReqType(e.target.value)}
              >
                <option>Access Summary of My Personal Data</option>
                <option>Correction / Update of Personal Data</option>
                <option>Erasure / Deletion of Personal Data</option>
                <option>Withdraw Consent</option>
                <option>Nomination under Section 14</option>
                <option>Privacy Grievance</option>
              </select>
            </div>
            <div className="dpdp-form-full">
              <label htmlFor="dpdp-details">Additional Details (Optional)</label>
              <textarea
                id="dpdp-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Booking dates or specific information to help us locate your record..."
              />
            </div>
            <div className="dpdp-form-full">
              <button type="submit" className="dpdp-btn dpdp-btn-primary">
                Send Request to Grievance Officer
              </button>
              {submitted && (
                <div className="dpdp-form-status" role="status">
                  Your email client has been opened with your structured DPDP request to karunavillastay@gmail.com.
                </div>
              )}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default PrivacyPolicyPage;
