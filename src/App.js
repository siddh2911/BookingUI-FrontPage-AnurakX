import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { getRooms, getAvailability } from './services/api';
import { trackClarityEvent } from './services/clarity';
import Header from './components/Header';
import Footer from './components/Footer';
import AvailabilityModal from './components/AvailabilityModal';
import BackgroundMusic from './components/BackgroundMusic';
import Home from './components/Home';
import FoodOrder from './components/FoodOrder';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import DpdpConsentBanner from './components/DpdpConsentBanner';
import { LocaleProvider } from './context/LocaleContext';
import './App.css';

function RouteMetaUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isFood = pathname === '/food';
    const isPrivacy = pathname === '/privacy';
    document.title = isFood
      ? 'In-House Dining & Menu | Karuna Villa Homestay Varanasi'
      : isPrivacy
      ? 'DPDP Privacy Notice & Data Rights | Karuna Villa Varanasi'
      : 'Karuna Villa | Best Luxury Homestay & Airbnb in Varanasi — Book Direct';

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        isFood
          ? 'https://karunavillas.com/food'
          : isPrivacy
          ? 'https://karunavillas.com/privacy'
          : 'https://karunavillas.com/'
      );
    }
  }, [pathname]);

  return null;
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDates, setSelectedDates] = useState({ checkIn: null, checkOut: null });
  const [searchResults, setSearchResults] = useState([]);
  const [allRooms, setAllRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);
  const [guestCount, setGuestCount] = useState(4);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    const fetchAllRooms = async () => {
      setIsLoading(true);
      try {
        const data = await getRooms();
        setAllRooms(data);
        setSearchResults(data);
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllRooms();
  }, []);

  useEffect(() => {
    if (selectedDates.checkIn && selectedDates.checkOut) {
      performSearch(selectedDates.checkIn, selectedDates.checkOut);
    }
  }, [guestCount]);

  const toggleModal = () => {
    setIsModalOpen(prev => {
      if (!prev) trackClarityEvent('calendar_opened');
      return !prev;
    });
  };

  const performSearch = async (checkIn, checkOut) => {
    setHasSearched(true);
    setIsLoading(true);
    const startStr = `${checkIn.getFullYear()}-${String(checkIn.getMonth() + 1).padStart(2, '0')}-${String(checkIn.getDate()).padStart(2, '0')}`;
    const endStr = `${checkOut.getFullYear()}-${String(checkOut.getMonth() + 1).padStart(2, '0')}-${String(checkOut.getDate()).padStart(2, '0')}`;
    trackClarityEvent('availability_searched', { checkIn: startStr, checkOut: endStr, guests: guestCount });

    try {
      const availableData = await getAvailability(startStr, endStr);
      const realRooms = allRooms.filter(r => !r.isFullVilla && String(r.id) !== 'full-villa');

      const findAvailableMatch = (room) =>
        availableData.find(ar =>
          String(ar.id) === String(room.id) ||
          (room.roomNumber && ar.roomNumber && String(ar.roomNumber) === String(room.roomNumber))
        );

      const areAllVillaPartsAvailable =
        realRooms.length > 0 && realRooms.every(r => Boolean(findAvailableMatch(r)));

      const updatedResults = allRooms.map(room => {
        if (room.isFullVilla || String(room.id) === 'full-villa') {
          return {
            ...room,
            guests: `${guestCount} Adults`,
            isAvailable: areAllVillaPartsAvailable,
            pricePerNight: room.pricePerNight
          };
        }

        const availableRoom = findAvailableMatch(room);
        if (availableRoom) {
          return {
            ...room,
            guests: `${guestCount} Adults`,
            isAvailable: true,
            pricePerNight: availableRoom.pricePerNight ?? room.pricePerNight,
            defaultCheckInTime: availableRoom.defaultCheckInTime ?? room.defaultCheckInTime,
            defaultCheckOutTime: availableRoom.defaultCheckOutTime ?? room.defaultCheckOutTime
          };
        }

        return {
          ...room,
          guests: `${guestCount} Adults`,
          isAvailable: false
        };
      });

      setSearchResults(updatedResults);

      setTimeout(() => {
        const roomsSection = document.getElementById('rooms');
        if (roomsSection) {
          roomsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (error) {
      const fallbackResults = allRooms.map(room => ({
        ...room,
        guests: `${guestCount} Adults`,
        isAvailable: true
      }));
      setSearchResults(fallbackResults);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDateSelect = (checkIn, checkOut) => {
    setSelectedDates({ checkIn, checkOut });
    performSearch(checkIn, checkOut);
  };

  const handleBookStay = (discountValue = 0) => {
    if (typeof discountValue === 'number') {
      setDiscount(discountValue);
    }

    const roomsSection = document.getElementById('rooms');
    if (roomsSection) {
      roomsSection.scrollIntoView({ behavior: 'smooth' });
    }

    if (!selectedDates.checkIn || !selectedDates.checkOut) {
      setIsModalOpen(true);
      return;
    }

    performSearch(selectedDates.checkIn, selectedDates.checkOut);
  };

  return (
    <LocaleProvider>
      <Router>
        <RouteMetaUpdater />
        <div className="App">
          <Header onBookNow={toggleModal} />
          <Routes>
            <Route path="/" element={
              <Home
                onSearch={handleBookStay}
                onOpenCalendar={toggleModal}
                checkIn={selectedDates.checkIn}
                checkOut={selectedDates.checkOut}
                searchResults={searchResults}
                isLoading={isLoading}
                hasSearched={hasSearched}
                guestCount={guestCount}
                setGuestCount={setGuestCount}
                discount={discount}
              />
            } />
            <Route path="/food" element={<FoodOrder />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
          </Routes>
          <Footer />
          <DpdpConsentBanner />
          <AvailabilityModal
            isOpen={isModalOpen}
            onClose={toggleModal}
            onDateSelect={handleDateSelect}
          />
          <BackgroundMusic />
        </div>
      </Router>
    </LocaleProvider>
  );
}

export default App;
