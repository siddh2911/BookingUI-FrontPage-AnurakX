import React, { useRef, useLayoutEffect } from 'react';
import { MapPin, Coffee, Home, Users, Shield, Bell } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../context/LocaleContext';
import './Amenities.css';

gsap.registerPlugin(ScrollTrigger);

const amenityIcons = [
    <Home size={24} />,
    <Coffee size={24} />,
    <MapPin size={24} />,
    <Users size={24} />,
    <Shield size={24} />,
    <Bell size={24} />
];

const Amenities = () => {
    const { t } = useLocale();
    return (
        <section className="amenities-section" id="experiences">
            <div className="amenities-container">
                <div className="section-header">
                    <span className="section-subtitle">{t.amenities.subtitle}</span>
                    <h2 className="section-title">{t.amenities.title}</h2>
                </div>

                <div className="amenities-grid">
                    {t.amenities.items.map((item, index) => (
                        <div key={index} className="amenity-card">
                            <div className="amenity-icon">{amenityIcons[index]}</div>
                            <h4>{item.title}</h4>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Amenities;
