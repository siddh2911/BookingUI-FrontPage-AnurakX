import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FaqSection.css';

const faqs = [
    {
        question: "Is Karuna Villa available on Airbnb and for direct booking in Varanasi?",
        answer: "Yes. Karuna Villa is a 5-star rated Airbnb and luxury homestay in Varanasi. Booking directly on karunavillas.com avoids third-party platform fees and unlocks seasonal direct-booking discounts of 10%."
    },
    {
        question: "Where is Karuna Villa located in Varanasi, and how close is it to Kashi Vishwanath Temple, Sarnath, and the Ghats?",
        answer: "Karuna Villa is located in VDA Colony, Phase-1, Badalalpur, Varanasi (221002) — a quiet, safe residential neighborhood with easy road connectivity to Sarnath, Kashi Vishwanath Temple, Dashashwamedh Ghat, Assi Ghat, and Lal Bahadur Shastri International Airport."
    },
    {
        question: "Can families or groups book the entire homestay villa in Varanasi?",
        answer: "Yes. Guests can book individual private suites such as Karuna Villa Elite and Karuna Villa Zenith, or reserve the entire villa exclusively for family trips, spiritual retreats, and group stays in Varanasi."
    },
    {
        question: "What amenities are included at Karuna Villa homestay?",
        answer: "Every stay includes air-conditioned bedrooms, high-speed Wi-Fi, dedicated workspaces, modern bathrooms, peaceful living areas, free parking, fresh in-house dining options, and personalized local host assistance."
    },
    {
        question: "How can I get a discount when booking Karuna Villa directly?",
        answer: "Select your check-in and check-out dates on karunavillas.com and apply our active seasonal promo code (WINTER10 from Nov 20 to Mar 30, or SUMMER10 the rest of the year) for 10% off your direct stay."
    },
    {
        question: "What are the check-in and check-out times at Karuna Villa?",
        answer: "Standard check-in is at 1:00 PM and check-out is at 11:00 AM. Early check-in or late check-out can be arranged subject to room availability by contacting us at +91 8953320940."
    }
];

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleIndex = (idx) => {
        setOpenIndex(prev => (prev === idx ? -1 : idx));
    };

    return (
        <section className="faq-section" id="faq" aria-labelledby="faq-heading">
            <div className="faq-container">
                <div className="faq-header">
                    <span className="faq-subtitle">Varanasi Homestay &amp; Stay Guide</span>
                    <h2 id="faq-heading" className="faq-title">Frequently Asked Questions</h2>
                    <p className="faq-desc">
                        Everything you need to know about booking our luxury homestay and Airbnb villa in Varanasi.
                    </p>
                </div>

                <div className="faq-list">
                    {faqs.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                                <button
                                    type="button"
                                    className="faq-question"
                                    onClick={() => toggleIndex(idx)}
                                    aria-expanded={isOpen}
                                >
                                    <span>{item.question}</span>
                                    <ChevronDown size={20} className="faq-chevron" />
                                </button>
                                {isOpen && (
                                    <div className="faq-answer">
                                        <p>{item.answer}</p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
