const envApiBaseUrl = import.meta.env?.VITE_API_BASE_URL;
const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export const API_BASE_URL = envApiBaseUrl || (isLocalHost ? 'http://localhost:8081' : 'https://api.karunavillas.com');

export const getRooms = async () => {
    const response = await fetch(`${API_BASE_URL}/api/public/rooms`);
    if (!response.ok) {
        throw new Error(`Error fetching rooms: ${response.statusText}`);
    }
    const data = await response.json();

    const fullVillaPrice = Array.isArray(data) && data.length > 0
        ? data.reduce((sum, r) => sum + (Number(r.pricePerNight) || 0), 0)
        : 10000;

    const firstRoom = Array.isArray(data) && data.length > 0 ? data[0] : null;
    const littleHaven = {
        id: 'full-villa',
        roomNumber: 'ALL',
        roomName: 'Little Haven',
        type: 'Full Villa',
        pricePerNight: fullVillaPrice || 10000,
        defaultCheckInTime: firstRoom?.defaultCheckInTime || '14:00',
        defaultCheckOutTime: firstRoom?.defaultCheckOutTime || '11:00',
        image: '/images/villa-2.png',
        size: '6000 sqft',
        guests: '8 Adults',
        isFullVilla: true,
    };

    return [...data, littleHaven];
};

export const getAvailability = async (startDate, endDate) => {
    const response = await fetch(`${API_BASE_URL}/available-rooms?startDate=${startDate}&endDate=${endDate}`);
    if (!response.ok) {
        throw new Error(`Error fetching availability: ${response.statusText}`);
    }
    return await response.json();
};

export const getMonthAvailability = async (year, month) => {
    const response = await fetch(`${API_BASE_URL}/api/public/month-availability?year=${year}&month=${month}`);
    if (!response.ok) {
        throw new Error(`Error fetching month availability: ${response.statusText}`);
    }
    return await response.json();
};

export const getPublicVaranasiEvents = async () => {
    const primaryUrl = `${API_BASE_URL}/api/public/varanasi-events`;
    try {
        const response = await fetch(primaryUrl);
        if (response.ok) {
            return await response.json();
        }
    } catch (_) {
        // Fall through to local backend fallback when developing on localhost
    }

    if (isLocalHost && API_BASE_URL !== 'http://localhost:8081') {
        const localRes = await fetch('http://localhost:8081/api/public/varanasi-events');
        if (localRes.ok) {
            return await localRes.json();
        }
    }

    throw new Error('Error fetching Varanasi events');
};
