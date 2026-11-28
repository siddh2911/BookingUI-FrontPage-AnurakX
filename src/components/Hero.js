import React, { useState } from 'react';
import BookingSearch from './BookingSearch';
import './Hero.css';

const Hero = ({ onSearch, onOpenCalendar, checkIn, checkOut, guestCount, setGuestCount }) => {
    const videoPlaylist = [
        "/videos/IMG_7808.mp4"
    ];
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    const handleVideoEnd = () => {
        if (videoPlaylist.length > 1) {
            setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videoPlaylist.length);
        }
    };

    return (
        <section className="hero-container">
            <div className="hero-bg">
                <video
                    key={`${currentVideoIndex}-${videoPlaylist.length}`}
                    autoPlay
                    loop={videoPlaylist.length === 1}
                    muted
                    playsInline
                    poster="/images/varanasi-exterior.jpg"
                    className="hero-video"
                    style={{
                        objectPosition: currentVideoIndex === 0 ? 'center 55%' : 'center center'
                    }}
                    onEnded={handleVideoEnd}
                >
                    <source src={videoPlaylist[currentVideoIndex]} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content container">
                <span className="hero-eyebrow">Karuna Villa · Luxury Homestay &amp; Airbnb in Varanasi</span>
                <h1 className="hero-title">A Sanctuary of<br />Timeless Elegance</h1>
                <p className="hero-subtitle">Experience our 5-star rated luxury homestay &amp; private villa in Varanasi — serene suites minutes from Kashi Vishwanath, Sarnath &amp; the Ganga Ghats.</p>
            </div>

            <div className="hero-search-wrapper container" id="booking-search">
                <BookingSearch
                    onSearch={onSearch}
                    onOpenCalendar={onOpenCalendar}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    guestCount={guestCount}
                    setGuestCount={setGuestCount}
                />
            </div>
        </section>
    );
};

export default Hero;
