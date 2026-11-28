export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'हि' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'ja', label: '日本語', short: '日本語' }
];

export const SUPPORTED_CURRENCIES = [
  { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
  { code: 'JPY', symbol: '¥', label: 'JPY (¥)' },
  { code: 'AUD', symbol: 'A$', label: 'AUD (A$)' },
  { code: 'CAD', symbol: 'C$', label: 'CAD (C$)' },
  { code: 'AED', symbol: 'AED ', label: 'AED' }
];

export const FALLBACK_RATES_FROM_INR = {
  INR: 1,
  USD: 0.0119,
  EUR: 0.0110,
  GBP: 0.0094,
  JPY: 1.82,
  AUD: 0.0183,
  CAD: 0.0166,
  AED: 0.0437
};

export const translations = {
  en: {
    promo: {
      mobile: 'Get 10% Off • Code:',
      desktopPrefix: 'Special Offer: Use code',
      desktopSuffix: 'for 10% off!'
    },
    nav: {
      dining: 'Dining',
      experiences: 'Experiences',
      contact: 'Contact',
      bookNow: 'Book Now'
    },
    hero: {
      eyebrow: 'Karuna Villa · Luxury Homestay & Airbnb in Varanasi',
      titleLine1: 'A Sanctuary of',
      titleLine2: 'Timeless Elegance',
      subtitle: 'Experience our 5-star rated luxury homestay & private villa in Varanasi — serene suites minutes from Kashi Vishwanath, Sarnath & the Ganga Ghats.'
    },
    search: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      addDates: 'Add dates',
      guests: 'Guests',
      adults: 'Adults',
      promoCode: 'Promo Code',
      addCode: 'Add code',
      bookStay: 'Book Stay',
      selectDatesFirst: 'Please select dates first',
      codeApplied: 'Code applied successfully!',
      seasonalEnded: 'Seasonal offer ended — use',
      instead: 'instead!',
      luckyExpired: 'This code was valid for the first 10 users',
      invalidCode: 'Invalid Coupon Code'
    },
    story: {
      marker: 'The Experience',
      titleLine1: 'Not Just a Stay.',
      titleLine2: 'A State of Mind.',
      subheading: 'A Peaceful Homestay in the Heart of Varanasi',
      body: "Varanasi isn't just a destination; it's an awakening. At Karuna Villa, we've curated a 5-star rated luxury homestay and Airbnb villa in Badalalpur that honors this eternal spirit. Whether you're seeking a quiet family retreat or a private base to explore Kashi Vishwanath, Sarnath, and the Ganga Ghats, our doors open to a world where tradition meets modern comfort.",
      feature1: 'Curated Luxury',
      feature2: 'Quietude',
      feature3: 'Service',
      quote: '"While we don\'t offer ordinary stays, we offer a value that is priceless—memories carved in stone and silence."'
    },
    rooms: {
      subtitle: 'Accommodations',
      title: 'Available Rooms',
      desc: 'Experience the pinnacle of luxury during your stay.',
      loading: 'Fetching live rates & availability...',
      soldOut: 'Sold Out',
      perNight: '/ night',
      checkInLabel: 'Check-in',
      checkOutLabel: 'Check-out',
      bookOnAirbnb: 'Book on Airbnb',
      bookOffline: 'Book Offline',
      bookStay: 'Book Stay',
      checkAvailability: 'Check Availability',
      noRoomsTitle: 'No Rooms Available',
      noRoomsDesc: "We couldn't find any rooms matching your criteria. Please try adjusting your filters."
    },
    amenities: {
      subtitle: 'Services & Facilities',
      title: 'Designed for Comfort',
      items: [
        { title: 'Your Private Space', desc: 'The privacy and comfort of a full apartment.' },
        { title: 'Home Comforts', desc: 'Fully furnished suites with modern essentials.' },
        { title: 'Peaceful Location', desc: 'Quiet setting minutes from Ghats & temples.' },
        { title: 'For Every Traveler', desc: 'Ideal for families, workations, and spiritual retreats.' },
        { title: 'Safe & Welcoming', desc: 'A secure, hygienic, and friendly environment.' },
        { title: 'Assisted Service', desc: 'Personalized host assistance for all your needs.' }
      ]
    },
    guide: {
      subtitle: 'Discover the City',
      title: 'The Soul of Varanasi',
      desc: 'Immerse yourself in the spiritual capital of India. Explore ancient temples, witness the divine Ganga Aarti, and walk through the timeless alleys of Kashi.'
    },
    faq: {
      subtitle: 'Varanasi Homestay & Stay Guide',
      title: 'Frequently Asked Questions',
      desc: 'Everything you need to know about booking our luxury homestay and Airbnb villa in Varanasi.',
      items: [
        {
          question: 'Is Karuna Villa available on Airbnb and for direct booking in Varanasi?',
          answer: 'Yes. Karuna Villa is a 5-star rated Airbnb and luxury homestay in Varanasi. Booking directly on karunavillas.com avoids third-party platform fees and unlocks seasonal direct-booking discounts of 10%.'
        },
        {
          question: 'Where is Karuna Villa located in Varanasi, and how close is it to Kashi Vishwanath Temple, Sarnath, and the Ghats?',
          answer: 'Karuna Villa is located in VDA Colony, Phase-1, Badalalpur, Varanasi (221002) — a quiet, safe residential neighborhood with easy road connectivity to Sarnath, Kashi Vishwanath Temple, Dashashwamedh Ghat, Assi Ghat, and Lal Bahadur Shastri International Airport.'
        },
        {
          question: 'Can families or groups book the entire homestay villa in Varanasi?',
          answer: 'Yes. Guests can book individual private suites such as Karuna Villa Elite and Karuna Villa Zenith, or reserve the entire villa exclusively for family trips, spiritual retreats, and group stays in Varanasi.'
        },
        {
          question: 'What amenities are included at Karuna Villa homestay?',
          answer: 'Every stay includes air-conditioned bedrooms, high-speed Wi-Fi, dedicated workspaces, modern bathrooms, peaceful living areas, free parking, fresh in-house dining options, and personalized local host assistance.'
        },
        {
          question: 'How can I get a discount when booking Karuna Villa directly?',
          answer: 'Select your check-in and check-out dates on karunavillas.com and apply our active seasonal promo code (WINTER10 from Nov 20 to Mar 30, or SUMMER10 the rest of the year) for 10% off your direct stay.'
        },
        {
          question: 'What are the check-in and check-out times at Karuna Villa?',
          answer: 'Standard check-in is at 1:00 PM and check-out is at 11:00 AM. Early check-in or late check-out can be arranged subject to room availability by contacting us at +91 8953320940.'
        }
      ]
    },
    footer: {
      explore: 'Explore',
      roomsSuites: 'Rooms & Suites',
      amenities: 'Amenities',
      varanasiGuide: 'Varanasi Guide',
      faqs: 'FAQs',
      information: 'Information',
      aboutUs: 'About Us',
      careers: 'Careers',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      newsletter: 'Newsletter',
      newsletterDesc: 'Subscribe for exclusive offers.',
      emailPlaceholder: 'Your email address',
      subscribe: 'Subscribe',
      rights: 'All rights reserved.'
    },
    locale: {
      language: 'Language',
      currency: 'Currency',
      detectedFor: 'Detected for'
    }
  },

  hi: {
    promo: {
      mobile: '10% छूट • कोड:',
      desktopPrefix: 'विशेष ऑफर: कोड',
      desktopSuffix: 'से पाएं 10% की छूट!'
    },
    nav: {
      dining: 'भोजन',
      experiences: 'अनुभव',
      contact: 'संपर्क',
      bookNow: 'बुक करें'
    },
    hero: {
      eyebrow: 'करुणा विला · वाराणसी का लक्ज़री होमस्टे और एयरबीएनबी',
      titleLine1: 'शाश्वत भव्यता का',
      titleLine2: 'शांतिपूर्ण निवास',
      subtitle: 'वाराणसी में हमारे 5-स्टार लक्ज़री होमस्टे और प्राइवेट विला का अनुभव करें — काशी विश्वनाथ, सारनाथ और गंगा घाटों से कुछ ही मिनट की दूरी पर।'
    },
    search: {
      checkIn: 'चेक-इन',
      checkOut: 'चेक-आउट',
      addDates: 'तारीख चुनें',
      guests: 'अतिथि',
      adults: 'वयस्क',
      promoCode: 'प्रोमो कोड',
      addCode: 'कोड दर्ज करें',
      bookStay: 'बुक करें',
      selectDatesFirst: 'कृपया पहले तारीखें चुनें',
      codeApplied: 'कोड सफलतापूर्वक लागू हो गया!',
      seasonalEnded: 'यह ऑफर समाप्त हो गया — उपयोग करें',
      instead: 'इसके बजाय!',
      luckyExpired: 'यह कोड पहले 10 उपयोगकर्ताओं के लिए था',
      invalidCode: 'अमान्य कूपन कोड'
    },
    story: {
      marker: 'अनुभव',
      titleLine1: 'केवल एक ठहराव नहीं।',
      titleLine2: 'मन की शांति।',
      subheading: 'वाराणसी के शांत हृदय में एक लक्ज़री होमस्टे',
      body: 'वाराणसी केवल एक गंतव्य नहीं, एक आध्यात्मिक जागृति है। करुणा विला में हमने बड़ालालपुर में एक 5-स्टार लक्ज़री होमस्टे और प्राइवेट विला तैयार किया है, जहाँ परंपरा और आधुनिक आराम का सुंदर संगम मिलता है।',
      feature1: 'लक्ज़री आराम',
      feature2: 'शांति',
      feature3: 'आतिथ्य सेवा',
      quote: '"हम केवल ठहरने की जगह नहीं, बल्कि अनमोल और यादगार अनुभव प्रदान करते हैं।"'
    },
    rooms: {
      subtitle: 'आवास',
      title: 'उपलब्ध कमरे',
      desc: 'अपने प्रवास के दौरान लक्ज़री और सुकून का अनुभव करें।',
      loading: 'लाइव दरें और उपलब्धता लोड हो रही हैं...',
      soldOut: 'उपलब्ध नहीं',
      perNight: '/ रात',
      checkInLabel: 'चेक-इन',
      checkOutLabel: 'चेक-आउट',
      bookOnAirbnb: 'Airbnb पर बुक करें',
      bookOffline: 'डायरेक्ट बुक करें',
      bookStay: 'बुक करें',
      checkAvailability: 'उपलब्धता देखें',
      noRoomsTitle: 'कोई कमरा उपलब्ध नहीं',
      noRoomsDesc: 'चुनी गई तारीखों के लिए कमरे उपलब्ध नहीं हैं। कृपया अन्य तारीखें आज़माएँ।'
    },
    amenities: {
      subtitle: 'सेवाएँ एवं सुविधाएँ',
      title: 'आपकी सुविधा के लिए निर्मित',
      items: [
        { title: 'आपका निजी स्थान', desc: 'पूरे अपार्टमेंट की निजता और आराम।' },
        { title: 'घर जैसा सुकून', desc: 'आधुनिक सुविधाओं से सुसज्जित कमरे।' },
        { title: 'शांत स्थान', desc: 'घाटों और मंदिरों के करीब शांत वातावरण।' },
        { title: 'हर यात्री के लिए', desc: 'परिवार, वर्केशन और आध्यात्मिक यात्रा के लिए आदर्श।' },
        { title: 'सुरक्षित एवं स्वच्छ', desc: 'सुरक्षित, स्वच्छ और मिलनसार माहौल।' },
        { title: 'व्यक्तिगत सहायता', desc: 'आपकी हर आवश्यकता के लिए होस्ट सहायता।' }
      ]
    },
    guide: {
      subtitle: 'शहर को जानें',
      title: 'वाराणसी की आत्मा',
      desc: 'भारत की आध्यात्मिक राजधानी का अनुभव करें। प्राचीन मंदिरों के दर्शन करें, दिव्य गंगा आरती देखें और काशी की गलियों को महसूस करें।'
    },
    faq: {
      subtitle: 'वाराणसी होमस्टे गाइड',
      title: 'अक्सर पूछे जाने वाले प्रश्न',
      desc: 'वाराणसी में हमारे लक्ज़री होमस्टे और विला की बुकिंग से जुड़ी सभी जानकारी।',
      items: [
        {
          question: 'क्या करुणा विला Airbnb और डायरेक्ट बुकिंग दोनों पर उपलब्ध है?',
          answer: 'हाँ। करुणा विला वाराणसी का 5-स्टार रेटेड Airbnb और लक्ज़री होमस्टे है। karunavillas.com पर सीधे बुक करने से अतिरिक्त शुल्क बचता है और 10% की सीज़नल छूट मिलती है।'
        },
        {
          question: 'करुणा विला वाराणसी में कहाँ स्थित है और मंदिर व घाट कितनी दूर हैं?',
          answer: 'करुणा विला VDA कॉलोनी, फेज़-1, बड़ालालपुर, वाराणसी (221002) में स्थित है — यहाँ से सारनाथ, काशी विश्वनाथ मंदिर, दशाश्वमेध घाट, अस्सी घाट और एयरपोर्ट तक आसान पहुँच है।'
        },
        {
          question: 'क्या परिवार या समूह पूरा विला एक साथ बुक कर सकते हैं?',
          answer: 'हाँ। आप करुणा विला एलीट या जेनिथ जैसे निजी सुइट चुन सकते हैं, या परिवार और समूह के लिए पूरा विला बुक कर सकते हैं।'
        },
        {
          question: 'करुणा विला होमस्टे में कौन-कौन सी सुविधाएँ शामिल हैं?',
          answer: 'एसी कमरे, हाई-स्पीड वाई-फाई, वर्कस्पेस, आधुनिक बाथरूम, फ्री पार्किंग, ताज़ा घर जैसा भोजन और 24/7 होस्ट सहायता शामिल है।'
        },
        {
          question: 'डायरेक्ट बुकिंग पर छूट कैसे मिलेगी?',
          answer: 'तारीखें चुनकर प्रोमो कोड WINTER10 (20 नवंबर–30 मार्च) या SUMMER10 (बाकी वर्ष) लगाएँ और 10% की तुरंत छूट पाएँ।'
        },
        {
          question: 'चेक-इन और चेक-आउट का समय क्या है?',
          answer: 'चेक-इन दोपहर 1:00 बजे और चेक-आउट सुबह 11:00 बजे है। उपलब्धता के अनुसार समय में बदलाव के लिए +91 8953320940 पर संपर्क करें।'
        }
      ]
    },
    footer: {
      explore: 'एक्सप्लोर करें',
      roomsSuites: 'कमरे और सुइट्स',
      amenities: 'सुविधाएँ',
      varanasiGuide: 'वाराणसी गाइड',
      faqs: 'सामान्य प्रश्न',
      information: 'जानकारी',
      aboutUs: 'हमारे बारे में',
      careers: 'करियर',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      newsletter: 'न्यूज़लेटर',
      newsletterDesc: 'विशेष ऑफ़र के लिए सदस्यता लें।',
      emailPlaceholder: 'आपका ईमेल पता',
      subscribe: 'सदस्यता लें',
      rights: 'सर्वाधिकार सुरक्षित।'
    },
    locale: {
      language: 'भाषा',
      currency: 'मुद्रा',
      detectedFor: 'स्थान'
    }
  },

  fr: {
    promo: {
      mobile: '-10% • Code :',
      desktopPrefix: 'Offre Spéciale : Utilisez le code',
      desktopSuffix: 'pour -10% !'
    },
    nav: {
      dining: 'Restauration',
      experiences: 'Expériences',
      contact: 'Contact',
      bookNow: 'Réserver'
    },
    hero: {
      eyebrow: 'Karuna Villa · Maison d’Hôtes & Airbnb de Luxe à Varanasi',
      titleLine1: 'Un Sanctuaire',
      titleLine2: 'd’Élégance Intemporelle',
      subtitle: 'Découvrez notre maison d’hôtes 5 étoiles et villa privée à Varanasi — suites paisibles à quelques minutes de Kashi Vishwanath, Sarnath et des Ghats du Gange.'
    },
    search: {
      checkIn: 'Arrivée',
      checkOut: 'Départ',
      addDates: 'Choisir dates',
      guests: 'Voyageurs',
      adults: 'Adultes',
      promoCode: 'Code Promo',
      addCode: 'Ajouter code',
      bookStay: 'Réserver',
      selectDatesFirst: 'Veuillez d’abord choisir vos dates',
      codeApplied: 'Code appliqué avec succès !',
      seasonalEnded: 'Offre expirée — utilisez',
      instead: 'à la place !',
      luckyExpired: 'Ce code était réservé aux 10 premiers voyageurs',
      invalidCode: 'Code promo invalide'
    },
    story: {
      marker: 'L’Expérience',
      titleLine1: 'Plus qu’un Séjour.',
      titleLine2: 'Un État d’Esprit.',
      subheading: 'Une Maison d’Hôtes Paisible au Cœur de Varanasi',
      body: 'Varanasi n’est pas qu’une destination, c’est un éveil. À Karuna Villa, nous avons conçu une maison d’hôtes de luxe 5 étoiles à Badalalpur où la tradition rencontre le confort moderne, à proximité de Kashi Vishwanath, Sarnath et des Ghats.',
      feature1: 'Luxe Raffiné',
      feature2: 'Quiétude',
      feature3: 'Service',
      quote: '« Nous n’offrons pas un simple séjour, mais des souvenirs inoubliables gravés dans la sérénité. »'
    },
    rooms: {
      subtitle: 'Hébergements',
      title: 'Chambres Disponibles',
      desc: 'Vivez le summum du confort durant votre séjour à Varanasi.',
      loading: 'Chargement des tarifs et disponibilités...',
      soldOut: 'Complet',
      perNight: '/ nuit',
      checkInLabel: 'Arrivée',
      checkOutLabel: 'Départ',
      bookOnAirbnb: 'Réserver sur Airbnb',
      bookOffline: 'Réserver Directement',
      bookStay: 'Réserver',
      checkAvailability: 'Voir Disponibilités',
      noRoomsTitle: 'Aucune Chambre Disponible',
      noRoomsDesc: 'Aucune chambre trouvée pour ces critères. Essayez d’ajuster vos dates.'
    },
    amenities: {
      subtitle: 'Services & Équipements',
      title: 'Conçu pour Votre Confort',
      items: [
        { title: 'Espace Privatif', desc: 'L’intimité et le confort d’un appartement entier.' },
        { title: 'Confort Maison', desc: 'Suites entièrement meublées avec équipements modernes.' },
        { title: 'Quartier Paisible', desc: 'Cadre calme à quelques minutes des Ghats et temples.' },
        { title: 'Pour Tous', desc: 'Idéal pour familles, télétravail et retraites spirituelles.' },
        { title: 'Sûr & Accueillant', desc: 'Un environnement sécurisé, propre et chaleureux.' },
        { title: 'Service Dédié', desc: 'Assistance personnalisée de votre hôte local.' }
      ]
    },
    guide: {
      subtitle: 'Découvrir la Ville',
      title: 'L’Âme de Varanasi',
      desc: 'Plongez dans la capitale spirituelle de l’Inde. Explorez les temples anciens, assistez au Ganga Aarti et flânez dans les ruelles de Kashi.'
    },
    faq: {
      subtitle: 'Guide Séjour Varanasi',
      title: 'Questions Fréquentes',
      desc: 'Tout savoir pour réserver notre maison d’hôtes et villa Airbnb à Varanasi.',
      items: [
        {
          question: 'Karuna Villa est-elle disponible sur Airbnb et en réservation directe à Varanasi ?',
          answer: 'Oui. Karuna Villa est une maison d’hôtes 5 étoiles sur Airbnb. En réservant directement sur karunavillas.com, vous évitez les frais de plateforme et profitez de 10 % de réduction saisonnière.'
        },
        {
          question: 'Où se situe Karuna Villa par rapport au temple Kashi Vishwanath, Sarnath et aux Ghats ?',
          answer: 'Karuna Villa se trouve à VDA Colony, Phase-1, Badalalpur, Varanasi (221002) — un quartier résidentiel calme avec accès facile à Sarnath, Kashi Vishwanath, Dashashwamedh Ghat, Assi Ghat et l’aéroport.'
        },
        {
          question: 'Les familles ou groupes peuvent-ils réserver toute la villa ?',
          answer: 'Oui. Vous pouvez réserver des suites privées (Karuna Villa Elite, Karuna Villa Zenith) ou privatiser toute la villa pour les voyages en famille ou en groupe.'
        },
        {
          question: 'Quels équipements sont inclus à Karuna Villa ?',
          answer: 'Climatisation, Wi-Fi haut débit, espace de travail, salles de bain modernes, parking gratuit, restauration maison et assistance locale personnalisée.'
        },
        {
          question: 'Comment bénéficier de la réduction directe ?',
          answer: 'Sélectionnez vos dates sur karunavillas.com et appliquez le code WINTER10 (20 nov.–30 mars) ou SUMMER10 (le reste de l’année) pour obtenir 10 % de remise.'
        },
        {
          question: 'Quels sont les horaires d’arrivée et de départ ?',
          answer: 'L’arrivée se fait à 13h00 et le départ à 11h00. Arrivée anticipée ou départ tardif possibles selon disponibilité au +91 8953320940.'
        }
      ]
    },
    footer: {
      explore: 'Explorer',
      roomsSuites: 'Chambres & Suites',
      amenities: 'Équipements',
      varanasiGuide: 'Guide de Varanasi',
      faqs: 'FAQ',
      information: 'Informations',
      aboutUs: 'À Propos',
      careers: 'Carrières',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      newsletter: 'Newsletter',
      newsletterDesc: 'Inscrivez-vous pour nos offres exclusives.',
      emailPlaceholder: 'Votre adresse e-mail',
      subscribe: 'S’inscrire',
      rights: 'Tous droits réservés.'
    },
    locale: {
      language: 'Langue',
      currency: 'Devise',
      detectedFor: 'Détecté pour'
    }
  },

  de: {
    promo: {
      mobile: '10% Rabatt • Code:',
      desktopPrefix: 'Sonderangebot: Code',
      desktopSuffix: 'für 10% Rabatt!'
    },
    nav: {
      dining: 'Küche',
      experiences: 'Erlebnisse',
      contact: 'Kontakt',
      bookNow: 'Jetzt Buchen'
    },
    hero: {
      eyebrow: 'Karuna Villa · Luxus-Homestay & Airbnb in Varanasi',
      titleLine1: 'Ein Refugium',
      titleLine2: 'Zeitloser Eleganz',
      subtitle: 'Erleben Sie unser 5-Sterne-Homestay & private Villa in Varanasi — ruhige Suiten nur wenige Minuten von Kashi Vishwanath, Sarnath & den Ganga-Ghats entfernt.'
    },
    search: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      addDates: 'Daten wählen',
      guests: 'Gäste',
      adults: 'Erwachsene',
      promoCode: 'Gutscheincode',
      addCode: 'Code eingeben',
      bookStay: 'Buchen',
      selectDatesFirst: 'Bitte wählen Sie zuerst Reisedaten',
      codeApplied: 'Code erfolgreich angewendet!',
      seasonalEnded: 'Aktion beendet — nutzen Sie',
      instead: 'stattdessen!',
      luckyExpired: 'Dieser Code galt nur für die ersten 10 Gäste',
      invalidCode: 'Ungültiger Gutscheincode'
    },
    story: {
      marker: 'Das Erlebnis',
      titleLine1: 'Mehr als ein Aufenthalt.',
      titleLine2: 'Ein Lebensgefühl.',
      subheading: 'Ein Ruhiges Homestay im Herzen von Varanasi',
      body: 'Varanasi ist mehr als ein Reiseziel — es ist ein Erwachen. In der Karuna Villa in Badalalpur verbinden sich jahrtausendealte Tradition und moderner Komfort zu einem 5-Sterne-Rückzugsort nahe Kashi Vishwanath, Sarnath und den Ghats.',
      feature1: 'Kuratierter Luxus',
      feature2: 'Ruhe',
      feature3: 'Service',
      quote: '„Wir bieten keine gewöhnlichen Übernachtungen, sondern unbezahlbare Erinnerungen in vollkommener Ruhe.“'
    },
    rooms: {
      subtitle: 'Unterkünfte',
      title: 'Verfügbare Zimmer',
      desc: 'Genießen Sie höchsten Komfort während Ihres Aufenthalts.',
      loading: 'Live-Preise & Verfügbarkeit werden geladen...',
      soldOut: 'Ausgebucht',
      perNight: '/ Nacht',
      checkInLabel: 'Check-in',
      checkOutLabel: 'Check-out',
      bookOnAirbnb: 'Auf Airbnb buchen',
      bookOffline: 'Direkt buchen',
      bookStay: 'Buchen',
      checkAvailability: 'Verfügbarkeit prüfen',
      noRoomsTitle: 'Keine Zimmer verfügbar',
      noRoomsDesc: 'Keine passenden Zimmer gefunden. Bitte passen Sie Ihre Daten an.'
    },
    amenities: {
      subtitle: 'Service & Ausstattung',
      title: 'Für Ihren Komfort Gestaltet',
      items: [
        { title: 'Privater Rückzugsort', desc: 'Die Privatsphäre einer eigenen Wohnung.' },
        { title: 'Wohnkomfort', desc: 'Voll ausgestattete Suiten mit modernem Komfort.' },
        { title: 'Ruhige Lage', desc: 'Entspannte Umgebung nahe Ghats & Tempeln.' },
        { title: 'Für Jeden Reisenden', desc: 'Ideal für Familien, Workations & Retreats.' },
        { title: 'Sicher & Herzlich', desc: 'Saubere, sichere und freundliche Atmosphäre.' },
        { title: 'Persönlicher Service', desc: 'Individuelle Betreuung durch Ihren Gastgeber.' }
      ]
    },
    guide: {
      subtitle: 'Die Stadt Entdecken',
      title: 'Die Seele von Varanasi',
      desc: 'Tauchen Sie ein in die spirituelle Hauptstadt Indiens — erkunden Sie alte Tempel, die Ganga Aarti und die zeitlosen Gassen von Kashi.'
    },
    faq: {
      subtitle: 'Varanasi Homestay Guide',
      title: 'Häufig Gestellte Fragen',
      desc: 'Alles Wichtige rund um die Buchung unseres Luxus-Homestays in Varanasi.',
      items: [
        {
          question: 'Ist die Karuna Villa auf Airbnb und direkt buchbar?',
          answer: 'Ja. Die Karuna Villa ist ein 5-Sterne-Airbnb & Homestay in Varanasi. Bei Direktbuchung auf karunavillas.com sparen Sie Plattformgebühren und erhalten 10 % Saisonrabatt.'
        },
        {
          question: 'Wo liegt die Karuna Villa und wie weit sind Tempel, Sarnath & Ghats?',
          answer: 'In der ruhigen VDA Colony, Phase-1, Badalalpur, Varanasi (221002) mit guter Anbindung an Sarnath, Kashi Vishwanath, Dashashwamedh Ghat, Assi Ghat und den Flughafen.'
        },
        {
          question: 'Können Familien oder Gruppen die gesamte Villa buchen?',
          answer: 'Ja. Sie können einzelne Suiten (Elite oder Zenith) oder die gesamte Villa exklusiv für Familien- und Gruppenreisen reservieren.'
        },
        {
          question: 'Welche Ausstattung ist im Homestay enthalten?',
          answer: 'Klimaanlage, schnelles WLAN, Arbeitsbereich, moderne Bäder, kostenfreie Parkplätze, frische Hausmannskost und persönliche Betreuung.'
        },
        {
          question: 'Wie erhalte ich den Direktbuchungs-Rabatt?',
          answer: 'Wählen Sie Ihre Daten auf karunavillas.com und geben Sie WINTER10 (20. Nov.–30. März) oder SUMMER10 (übrige Zeit) für 10 % Rabatt ein.'
        },
        {
          question: 'Wann sind Check-in und Check-out?',
          answer: 'Standard-Check-in ist ab 13:00 Uhr, Check-out bis 11:00 Uhr. Flexible Zeiten nach Verfügbarkeit unter +91 8953320940.'
        }
      ]
    },
    footer: {
      explore: 'Entdecken',
      roomsSuites: 'Zimmer & Suiten',
      amenities: 'Ausstattung',
      varanasiGuide: 'Varanasi Guide',
      faqs: 'FAQ',
      information: 'Informationen',
      aboutUs: 'Über Uns',
      careers: 'Karriere',
      privacy: 'Datenschutz',
      terms: 'AGB',
      newsletter: 'Newsletter',
      newsletterDesc: 'Abonnieren Sie exklusive Angebote.',
      emailPlaceholder: 'Ihre E-Mail-Adresse',
      subscribe: 'Abonnieren',
      rights: 'Alle Rechte vorbehalten.'
    },
    locale: {
      language: 'Sprache',
      currency: 'Währung',
      detectedFor: 'Erkannt für'
    }
  },

  es: {
    promo: {
      mobile: '10% Dto • Código:',
      desktopPrefix: 'Oferta Especial: Usa el código',
      desktopSuffix: 'para un 10% de descuento!'
    },
    nav: {
      dining: 'Gastronomía',
      experiences: 'Experiencias',
      contact: 'Contacto',
      bookNow: 'Reservar'
    },
    hero: {
      eyebrow: 'Karuna Villa · Homestay y Airbnb de Lujo en Varanasi',
      titleLine1: 'Un Santuario de',
      titleLine2: 'Elegancia Atemporal',
      subtitle: 'Disfruta de nuestro homestay 5 estrellas y villa privada en Varanasi — suites serenas a minutos de Kashi Vishwanath, Sarnath y los Ghats del Ganges.'
    },
    search: {
      checkIn: 'Entrada',
      checkOut: 'Salida',
      addDates: 'Elegir fechas',
      guests: 'Huéspedes',
      adults: 'Adultos',
      promoCode: 'Código Promo',
      addCode: 'Añadir código',
      bookStay: 'Reservar',
      selectDatesFirst: 'Por favor selecciona las fechas primero',
      codeApplied: '¡Código aplicado con éxito!',
      seasonalEnded: 'Oferta finalizada — usa',
      instead: 'en su lugar!',
      luckyExpired: 'Este código era válido para los primeros 10 usuarios',
      invalidCode: 'Código promocional inválido'
    },
    story: {
      marker: 'La Experiencia',
      titleLine1: 'No Solo una Estancia.',
      titleLine2: 'Un Estado de Ánimo.',
      subheading: 'Un Homestay Tranquilo en el Corazón de Varanasi',
      body: 'Varanasi no es solo un destino, es un despertar. En Karuna Villa hemos creado un homestay de lujo 5 estrellas en Badalalpur donde la tradición y el confort moderno se unen cerca de Kashi Vishwanath, Sarnath y los Ghats.',
      feature1: 'Lujo Cuidado',
      feature2: 'Quietud',
      feature3: 'Servicio',
      quote: '«No ofrecemos estancias ordinarias, sino recuerdos invaluables tallados en calma y silencio.»'
    },
    rooms: {
      subtitle: 'Alojamientos',
      title: 'Habitaciones Disponibles',
      desc: 'Vive la máxima comodidad durante tu visita a Varanasi.',
      loading: 'Cargando tarifas y disponibilidad...',
      soldOut: 'Agotado',
      perNight: '/ noche',
      checkInLabel: 'Entrada',
      checkOutLabel: 'Salida',
      bookOnAirbnb: 'Reservar en Airbnb',
      bookOffline: 'Reserva Directa',
      bookStay: 'Reservar',
      checkAvailability: 'Ver Disponibilidad',
      noRoomsTitle: 'Sin Habitaciones Disponibles',
      noRoomsDesc: 'No encontramos habitaciones para tus fechas. Intenta ajustar la búsqueda.'
    },
    amenities: {
      subtitle: 'Servicios e Instalaciones',
      title: 'Diseñado para tu Confort',
      items: [
        { title: 'Espacio Privado', desc: 'La privacidad y comodidad de un apartamento completo.' },
        { title: 'Comodidad de Hogar', desc: 'Suites totalmente amuebladas con todo lo moderno.' },
        { title: 'Ubicación Tranquila', desc: 'Entorno sereno a minutos de los Ghats y templos.' },
        { title: 'Para Cada Viajero', desc: 'Ideal para familias, teletrabajo y retiros espirituales.' },
        { title: 'Seguro y Acogedor', desc: 'Un ambiente seguro, higiénico y amigable.' },
        { title: 'Atención Personalizada', desc: 'Asistencia dedicada del anfitrión local.' }
      ]
    },
    guide: {
      subtitle: 'Descubre la Ciudad',
      title: 'El Alma de Varanasi',
      desc: 'Sumérgete en la capital espiritual de la India. Explora templos milenarios, presencia el Ganga Aarti y recorre las callejuelas de Kashi.'
    },
    faq: {
      subtitle: 'Guía de Estancia en Varanasi',
      title: 'Preguntas Frecuentes',
      desc: 'Todo lo que necesitas saber para reservar nuestro homestay y villa en Varanasi.',
      items: [
        {
          question: '¿Está disponible Karuna Villa en Airbnb y para reserva directa?',
          answer: 'Sí. Karuna Villa es un Airbnb y homestay de 5 estrellas en Varanasi. Al reservar en karunavillas.com evitas comisiones y obtienes un 10 % de descuento de temporada.'
        },
        {
          question: '¿Dónde está ubicada Karuna Villa respecto a Kashi Vishwanath, Sarnath y los Ghats?',
          answer: 'En VDA Colony, Phase-1, Badalalpur, Varanasi (221002), una zona residencial tranquila con fácil acceso a Sarnath, Kashi Vishwanath, Dashashwamedh Ghat, Assi Ghat y el aeropuerto.'
        },
        {
          question: '¿Pueden las familias o grupos reservar toda la villa?',
          answer: 'Sí. Puedes reservar suites individuales (Elite o Zenith) o toda la villa en exclusiva para viajes en familia o grupo.'
        },
        {
          question: '¿Qué servicios incluye Karuna Villa?',
          answer: 'Aire acondicionado, Wi-Fi de alta velocidad, espacio de trabajo, baños modernos, aparcamiento gratuito, comida casera y asistencia local.'
        },
        {
          question: '¿Cómo obtengo el descuento en reserva directa?',
          answer: 'Elige tus fechas en karunavillas.com y aplica WINTER10 (20 nov–30 mar) o SUMMER10 (resto del año) para 10 % de descuento.'
        },
        {
          question: '¿Cuáles son los horarios de entrada y salida?',
          answer: 'Entrada a las 13:00 y salida a las 11:00. Horarios flexibles sujetos a disponibilidad llamando al +91 8953320940.'
        }
      ]
    },
    footer: {
      explore: 'Explorar',
      roomsSuites: 'Habitaciones y Suites',
      amenities: 'Servicios',
      varanasiGuide: 'Guía de Varanasi',
      faqs: 'Preguntas Frecuentes',
      information: 'Información',
      aboutUs: 'Nosotros',
      careers: 'Empleo',
      privacy: 'Privacidad',
      terms: 'Términos',
      newsletter: 'Boletín',
      newsletterDesc: 'Suscríbete para ofertas exclusivas.',
      emailPlaceholder: 'Tu correo electrónico',
      subscribe: 'Suscribirse',
      rights: 'Todos los derechos reservados.'
    },
    locale: {
      language: 'Idioma',
      currency: 'Moneda',
      detectedFor: 'Detectado para'
    }
  },

  ja: {
    promo: {
      mobile: '10% OFF • コード:',
      desktopPrefix: '特別オファー：コード',
      desktopSuffix: 'で10%割引！'
    },
    nav: {
      dining: 'お食事',
      experiences: '体験',
      contact: 'お問い合わせ',
      bookNow: '今すぐ予約'
    },
    hero: {
      eyebrow: 'Karuna Villa · バラナシの高級ホームステイ＆Airbnb',
      titleLine1: '時代を超えた',
      titleLine2: '静寂と優雅の聖域',
      subtitle: 'バラナシの5つ星評価の高級ホームステイ＆貸切ヴィラ — カーシー・ヴィシュワナート寺院、サールナート、ガンジス川のガートから数分の静かな滞在。'
    },
    search: {
      checkIn: 'チェックイン',
      checkOut: 'チェックアウト',
      addDates: '日付を選択',
      guests: '人数',
      adults: '大人',
      promoCode: 'プロモコード',
      addCode: 'コードを入力',
      bookStay: '予約する',
      selectDatesFirst: '先に日付を選択してください',
      codeApplied: '割引コードが適用されました！',
      seasonalEnded: 'このキャンペーンは終了しました —',
      instead: 'をご利用ください！',
      luckyExpired: 'このコードは先着10名様限定でした',
      invalidCode: '無効なクーポンコードです'
    },
    story: {
      marker: '滞在体験',
      titleLine1: '単なる宿泊ではなく、',
      titleLine2: '心が整う時間。',
      subheading: 'バラナシ中心部の静かな高級ホームステイ',
      body: 'バラナシは訪れる場所ではなく、心が目覚める場所です。Karuna Villaはバダラルプルの静かな住宅街にある5つ星ヴィラで、伝統の息吹と現代の快適さを兼ね備えています。',
      feature1: '上質な空間',
      feature2: '静寂',
      feature3: 'おもてなし',
      quote: '「ありふれた滞在ではなく、静寂と記憶に刻まれるかけがえのない価値をお届けします。」'
    },
    rooms: {
      subtitle: '客室のご案内',
      title: '空室・客室一覧',
      desc: 'バラナシ滞在を最高に快適にする客室をご用意しています。',
      loading: '最新料金と空室状況を取得中...',
      soldOut: '満室',
      perNight: '/ 泊',
      checkInLabel: 'チェックイン',
      checkOutLabel: 'チェックアウト',
      bookOnAirbnb: 'Airbnbで予約',
      bookOffline: '直接予約',
      bookStay: '予約する',
      checkAvailability: '空室を確認',
      noRoomsTitle: '空室が見つかりませんでした',
      noRoomsDesc: '条件に合う客室がありません。日程を変更してお試しください。'
    },
    amenities: {
      subtitle: 'サービス＆設備',
      title: '快適さへのこだわり',
      items: [
        { title: 'プライベート空間', desc: '一棟・アパートのようなプライバシーと快適さ。' },
        { title: '自宅のような寛ぎ', desc: 'モダンな設備を備えたフル家具付きスイート。' },
        { title: '静かな立地', desc: 'ガートや寺院・サールナートへ好アクセス。' },
        { title: 'あらゆる旅に', desc: 'ご家族、ワーケーション、巡礼の旅に最適。' },
        { title: '安心・清潔', desc: '安全で衛生的な温かい滞在環境。' },
        { title: 'ホストサポート', desc: '現地ホストによるきめ細やかなご案内。' }
      ]
    },
    guide: {
      subtitle: '街を巡る',
      title: 'バラナシの魂',
      desc: 'インドの精神的中心地へ。古の寺院や幻想的なガンガー・アールティ、歴史あるカーシーの路地をご堪能ください。'
    },
    faq: {
      subtitle: 'バラナシ滞在ガイド',
      title: 'よくあるご質問',
      desc: 'バラナシの高級ホームステイ・Airbnbヴィラのご予約に関するご案内。',
      items: [
        {
          question: 'Karuna VillaはAirbnbと公式サイトのどちらからも予約できますか？',
          answer: 'はい。Karuna Villaは5つ星評価のAirbnb兼ホームステイです。公式サイト（karunavillas.com）からの直接予約なら手数料がかからず、季節限定の10%割引が適用されます。'
        },
        {
          question: 'バラナシのどこにあり、サールナートやガートからのアクセスは？',
          answer: 'VDA Colony, Phase-1, Badalalpur（221002）の静かで安全な住宅街にあり、サールナート、カーシー・ヴィシュワナート寺院、ダシャーシュワメード・ガート、空港へもスムーズにアクセスできます。'
        },
        {
          question: '家族やグループでヴィラ全体を貸切予約できますか？',
          answer: 'はい。プライベートスイート（Elite / Zenith）ごとのご予約に加え、ご家族やグループでの一棟貸切も可能です。'
        },
        {
          question: 'どのような設備・アメニティがありますか？',
          answer: 'エアコン、高速Wi-Fi、ワークスペース、清潔なバスルーム、無料駐車場、家庭的なお食事、現地ホストのサポートが含まれます。'
        },
        {
          question: '直接予約の割引はどのように利用できますか？',
          answer: '日程を選択し、プロモコード WINTER10（11月20日〜3月30日）または SUMMER10（その他期間）を入力すると10%割引になります。'
        },
        {
          question: 'チェックイン・チェックアウト時間は何時ですか？',
          answer: 'チェックインは13:00、チェックアウトは11:00です。アーリーチェックイン等は空き状況に応じて +91 8953320940 にてご相談いただけます。'
        }
      ]
    },
    footer: {
      explore: 'ご案内',
      roomsSuites: '客室＆スイート',
      amenities: '設備',
      varanasiGuide: 'バラナシガイド',
      faqs: 'よくある質問',
      information: 'インフォメーション',
      aboutUs: '当ヴィラについて',
      careers: '採用情報',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
      newsletter: 'ニュースレター',
      newsletterDesc: '限定オファーをお届けします。',
      emailPlaceholder: 'メールアドレス',
      subscribe: '登録する',
      rights: 'All rights reserved.'
    },
    locale: {
      language: '言語',
      currency: '通貨',
      detectedFor: '検出地域'
    }
  }
};
