import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import './FaqSection.css';

gsap.registerPlugin(ScrollTrigger);

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const sectionRef = useRef(null);
    const answerRefs = useRef([]);
    const { t } = useLocale();
    const faqs = t.faq.items;

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".faq-header",
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });

            tl.from(".faq-subtitle", { y: 20, opacity: 0, duration: 0.7, ease: "power2.out" })
                .from(".faq-title", { y: 28, opacity: 0, duration: 0.85, ease: "power3.out" }, "-=0.45")
                .from(".faq-header-line", { scaleX: 0, duration: 0.8, ease: "power2.out" }, "-=0.5")
                .from(".faq-desc", { y: 18, opacity: 0, duration: 0.7, ease: "power2.out" }, "-=0.5");

            gsap.from(".faq-item", {
                y: 26,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                    trigger: ".faq-list",
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        answerRefs.current.forEach((el, idx) => {
            if (!el) return;
            gsap.killTweensOf(el);
            if (openIndex === idx) {
                gsap.to(el, {
                    height: "auto",
                    opacity: 1,
                    duration: 0.42,
                    ease: "power3.out"
                });
            } else {
                gsap.to(el, {
                    height: 0,
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.inOut"
                });
            }
        });
    }, [openIndex]);

    const toggleIndex = (idx) => {
        setOpenIndex(prev => (prev === idx ? -1 : idx));
    };

    return (
        <section className="faq-section" id="faq" ref={sectionRef} aria-labelledby="faq-heading">
            <div className="faq-container">
                <div className="faq-header">
                    <span className="faq-subtitle">{t.faq.subtitle}</span>
                    <h2 id="faq-heading" className="faq-title">{t.faq.title}</h2>
                    <div className="faq-header-line" aria-hidden="true"></div>
                    <p className="faq-desc">{t.faq.desc}</p>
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
                                    <span className="faq-question-left">
                                        <span className="faq-number">{String(idx + 1).padStart(2, '0')}</span>
                                        <span className="faq-question-text">{item.question}</span>
                                    </span>
                                    <span className="faq-icon-wrap" aria-hidden="true">
                                        <ChevronDown size={18} className="faq-chevron" />
                                    </span>
                                </button>
                                <div
                                    className="faq-answer-wrapper"
                                    ref={el => { answerRefs.current[idx] = el; }}
                                    style={{ height: idx === 0 ? 'auto' : 0, opacity: idx === 0 ? 1 : 0 }}
                                >
                                    <div className="faq-answer">
                                        <p>{item.answer}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
