import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../context/LocaleContext';
import './StorySection.css';

gsap.registerPlugin(ScrollTrigger);

const StorySection = () => {
    const sectionRef = useRef(null);
    const { t } = useLocale();

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%", 
                    toggleActions: "play none none reverse"
                    
                }
            });

            tl.from(".chapter-marker", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" })
                .from("h2", { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
                .from(".header-line", { width: 0, duration: 1, ease: "power2.out" }, "-=0.4")
                .from(".story-img-card", {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power3.out"
                }, "-=0.6")
                .from(".story-editorial-text", {
                    x: 30,
                    opacity: 0,
                    duration: 1,
                    ease: "power2.out"
                }, "-=0.8");

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="story-section" id="story" ref={sectionRef}>
            <div className="story-container">
                <div className="story-header">
                    <span className="chapter-marker">{t.story.marker}</span>
                    <h2>{t.story.titleLine1}<br />{t.story.titleLine2}</h2>
                    <div className="header-line"></div>
                </div>

                <div className="story-content-wrapper">
                    <div className="story-visuals">
                        <div className="story-img-card main-img">
                            <img src="/images/varanasi-hero-custom.jpg" alt="Ganga Aarti lamps in Varanasi near Karuna Villa homestay" loading="lazy" />
                        </div>
                        <div className="story-img-card secondary-img">
                            <img src="/images/varanasi-hero-custom-2.jpg" alt="Evening celebration at the Varanasi Ghats" loading="lazy" />
                        </div>
                    </div>

                    <div className="story-editorial-text">
                        <h3>{t.story.subheading}</h3>
                        <p>{t.story.body}</p>

                        <div className="story-features">
                            <div className="feature-item">
                                <span className="feature-icon">✨</span>
                                <h4>{t.story.feature1}</h4>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">🌿</span>
                                <h4>{t.story.feature2}</h4>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">🤝</span>
                                <h4>{t.story.feature3}</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="story-footer">
                    <p><em>{t.story.quote}</em></p>
                </div>
            </div>
        </section>
    );
};

export default StorySection;
