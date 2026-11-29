import React, { useState } from 'react';
import { Calendar, Users } from 'lucide-react';
import { getActivePromoCode, ALL_PROMO_CODES } from '../utils/promo';
import { useLocale } from '../context/LocaleContext';
import './BookingSearch.css';

const BookingSearch = ({ onSearch, onOpenCalendar, checkIn, checkOut, guestCount, setGuestCount }) => {
    const [coupon, setCoupon] = useState('');
    const [couponMessage, setCouponMessage] = useState('');
    const [couponStatus, setCouponStatus] = useState('');
    const { t, language } = useLocale();

    const formatDate = (date) => {
        if (!date) return '';
        return date.toLocaleDateString(language === 'en' ? 'en-US' : language, { month: 'short', day: 'numeric' });
    };

    const handleCouponChange = (e) => {
        setCoupon(e.target.value);
        setCouponMessage('');
        setCouponStatus('');
    };

    const handleSearchClick = () => {
        const code = coupon.trim().toUpperCase();
        const activePromoCode = getActivePromoCode();
        if (code) {
            if (code === activePromoCode) {
                if (!checkIn || !checkOut) {
                    setCouponStatus('error');
                    setCouponMessage(t.search.selectDatesFirst);
                } else {
                    setCouponStatus('success');
                    setCouponMessage(t.search.codeApplied);
                    onSearch(10);
                }
            } else if (ALL_PROMO_CODES.has(code)) {
                setCouponStatus('error');
                setCouponMessage(`${t.search.seasonalEnded} ${activePromoCode} ${t.search.instead}`);
                onSearch(0);
            } else if (code === 'LUCKY 10') {
                setCouponStatus('error');
                setCouponMessage(t.search.luckyExpired);
                onSearch(0);
            } else {
                setCouponStatus('error');
                setCouponMessage(t.search.invalidCode);
                onSearch(0);
            }
        } else {
            onSearch(0);
        }
    };

    return (
        <div className="booking-search-bar">
            <div className="search-field">

                <label>{t.search.checkIn}</label>
                <div className="input-with-icon" onClick={onOpenCalendar} style={{ cursor: 'pointer' }}>
                    <Calendar size={18} className="field-icon" />
                    <input
                        type="text"
                        placeholder={t.search.addDates}
                        value={formatDate(checkIn)}
                        readOnly
                    />
                </div>
            </div>

            <div className="divider-vertical"></div>

            <div className="search-field">
                <label>{t.search.checkOut}</label>
                <div className="input-with-icon" onClick={onOpenCalendar} style={{ cursor: 'pointer' }}>
                    <Calendar size={18} className="field-icon" />
                    <input
                        type="text"
                        placeholder={t.search.addDates}
                        value={formatDate(checkOut)}
                        readOnly
                    />
                </div>
            </div>

            <div className="divider-vertical"></div>

            <div className="search-field">
                <label>{t.search.guests}</label>
                <div className="input-with-icon">
                    <Users size={18} className="field-icon" />
                    <select
                        value={`${guestCount} Adults`}
                        onChange={(e) => setGuestCount(parseInt(e.target.value))}
                    >
                        {[...Array(4)].map((_, i) => (
                            <option key={i + 1} value={`${i + 1} Adults`}>{i + 1} {t.search.adults}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="divider-vertical"></div>

            <div className="search-field coupon-field">
                <label>{t.search.promoCode}</label>
                <div className="input-with-icon">
                    <input
                        type="text"
                        placeholder={t.search.addCode}
                        value={coupon}
                        onChange={handleCouponChange}
                        className={couponStatus === 'error' ? 'error-input' : ''}
                    />
                </div>
                {couponMessage && (
                    <span className={couponStatus === 'success' ? 'coupon-success' : 'coupon-error'}>
                        {couponMessage}
                    </span>
                )}
            </div>

            <button className="search-btn" onClick={handleSearchClick}>
                {t.search.bookStay}
            </button>
        </div>
    );
};

export default BookingSearch;
