import React, { useState, useEffect } from 'react';
import { getPublicVaranasiEvents } from '../services/api';
import './VaranasiEventsSection.css';

const formatShortDate = (iso) => {
  if (!iso) return '';
  const trimmed = String(iso).trim();
  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return trimmed;
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

const parseMonthDayParts = (iso) => {
  const match = String(iso || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return { month: 'KASHI', day: '—' };
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return {
    month: d.toLocaleDateString('en-IN', { month: 'short' }),
    day: String(d.getDate()).padStart(2, '0'),
  };
};

const getFestivalImage = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.includes('sangamam')) return '/images/festivals/kashi-tamil-sangamam.jpg';
  if (lower.includes('christmas') || lower.includes('new year')) return '/images/festivals/christmas-new-year.jpg';
  if (lower.includes('sankranti')) return '/images/festivals/makar-sankranti.jpg';
  if (lower.includes('kashiyatra') || lower.includes('bhu')) return '/images/festivals/bhu-fest.jpg';
  if (lower.includes('shivaratri') || lower.includes('sawan') || lower.includes('shravan')) return '/images/festivals/maha-shivaratri.jpg';
  if (lower.includes('holi') || lower.includes('rangbhari') || lower.includes('masan')) return '/images/festivals/holi-varanasi.jpg';
  if (lower.includes('buddha') || lower.includes('sarnath')) return '/images/varanasi/sarnath_final.jpg';
  if (lower.includes('ganga') || lower.includes('dev deepawali') || lower.includes('diwali') || lower.includes('chhath')) return '/images/varanasi/aarti.jpg';
  return '/images/varanasi-hero-custom.jpg';
};

const getFestivalBlurb = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.includes('sangamam')) return 'Celebrating ancient cultural, musical, and spiritual ties between Kashi and Tamil Nadu along the ghats.';
  if (lower.includes('christmas') || lower.includes('new year')) return 'Crisp winter mornings, golden river sunrises, and festive holiday stays in Varanasi.';
  if (lower.includes('sankranti')) return 'Sacred dawn dips in the Ganga, colorful kites over the ghats, and traditional winter delicacies.';
  if (lower.includes('kashiyatra') || lower.includes('bhu')) return 'Annual cultural showcase, concerts, and student performances across the historic BHU campus.';
  if (lower.includes('republic')) return 'A relaxing long winter weekend to explore Sarnath, Kashi Vishwanath Corridor, and evening Aarti.';
  if (lower.includes('shivaratri')) return 'Varanasi’s most iconic spiritual night with grand processions and all-night chants at Kashi Vishwanath.';
  if (lower.includes('masan') || lower.includes('rangbhari')) return 'Unique Kashi traditions at Manikarnika and Vishwanath Gali ushering in the season of colors.';
  if (lower.includes('holi')) return 'Joyful music, colors, thandai, and festive gatherings across the heritage lanes of Banaras.';
  if (lower.includes('buddha')) return 'Serene prayers, monastery illuminations, and cultural gatherings at nearby Sarnath.';
  if (lower.includes('dussehra') && lower.includes('ganga')) return 'Grand evening Maha Aarti and devotion celebrating the sacred descent of River Ganga.';
  if (lower.includes('sawan') || lower.includes('shravan')) return 'Auspicious monsoon Mondays filled with devotion and timeless chants across Kashi.';
  if (lower.includes('dev deepawali')) return 'Over a million earthen diyas illuminate all 84 ghats of Varanasi in an unforgettable spectacle.';
  if (lower.includes('diwali')) return 'Warm lantern-lit evenings, festive sweets, and glowing riverfronts across Varanasi.';
  if (lower.includes('chhath')) return 'Soulful sunrise and sunset prayers along the banks of the Ganga.';
  return 'Experience Varanasi’s living heritage and cultural celebrations from the tranquility of Karuna Villa.';
};

const formatDateRange = (raw) => {
  if (!raw) return '';
  if (String(raw).includes('→')) {
    const [s, e] = String(raw).split('→');
    return `${formatShortDate(s)} – ${formatShortDate(e)}`;
  }
  return formatShortDate(raw);
};

const formatPubDate = (pubDate) => {
  if (!pubDate) return '';
  const parsed = new Date(pubDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

const VARANASI_GALLERY = [
  '/images/varanasi/dashashwamedh_new.jpg',
  '/images/varanasi/kashi_new.webp',
  '/images/varanasi/assighat_new.jpg',
  '/images/varanasi/sarnath_final.jpg',
  '/images/varanasi/aarti.jpg',
  '/images/varanasi-hero-custom.jpg',
  '/images/varanasi/sarnath_new.webp',
  '/images/varanasi-hero-custom-2.jpg',
  '/images/varanasi-hero-custom-3.jpg',
];

const pickEditorialImage = (title = '', topic = '', index = 0) => {
  const text = `${title} ${topic}`.toLowerCase();
  if (text.includes('sarnath') || text.includes('buddha') || text.includes('museum')) {
    return index % 2 === 0 ? '/images/varanasi/sarnath_final.jpg' : '/images/varanasi/sarnath_new.webp';
  }
  if (text.includes('aarti') || text.includes('dev deepawali') || text.includes('ganga') || text.includes('dashashwamedh') || text.includes('chhath')) {
    return index % 2 === 0 ? '/images/varanasi/dashashwamedh_new.jpg' : '/images/varanasi/aarti.jpg';
  }
  if (text.includes('vishwanath') || text.includes('kashi') || text.includes('shiv') || text.includes('temple') || text.includes('pilgrim') || text.includes('sawan')) {
    return '/images/varanasi/kashi_new.webp';
  }
  if (text.includes('assi') || text.includes('concert') || text.includes('bhu') || text.includes('cruise') || text.includes('holi')) {
    return '/images/varanasi/assighat_new.jpg';
  }
  if (text.includes('weather') || text.includes('airport') || text.includes('train') || text.includes('vande bharat') || text.includes('tourism')) {
    return index % 2 === 0 ? '/images/varanasi-hero-custom.jpg' : '/images/varanasi-hero-custom-2.jpg';
  }
  return VARANASI_GALLERY[index % VARANASI_GALLERY.length];
};

const isWeddingItem = (text = '') => {
  const lower = String(text).toLowerCase();
  return (
    lower.includes('lagan') ||
    lower.includes('vivah') ||
    lower.includes('muhurat') ||
    lower.includes('wedding') ||
    lower.includes('shadi') ||
    lower.includes('baraat')
  );
};

const isToiImageOrSource = (imageUrl = '', source = '') => {
  const u = String(imageUrl || '').toLowerCase();
  const s = String(source || '').toLowerCase();
  return (
    u.includes('toiimg') ||
    u.includes('timesofindia') ||
    u.includes('indiatimes') ||
    s.includes('times of india') ||
    s.includes('indiatimes')
  );
};

const resolveCardImage = (item, index = 0) => {
  if (item?.origin === 'CALENDAR') {
    const festivalImg = getFestivalImage(item.title || item.name);
    return { imgSrc: festivalImg, fallbackImg: festivalImg };
  }
  const fallbackImg = VARANASI_GALLERY[index % VARANASI_GALLERY.length];
  if (!item?.imageUrl || isToiImageOrSource(item.imageUrl, item.source)) {
    return { imgSrc: fallbackImg, fallbackImg };
  }
  return { imgSrc: item.imageUrl, fallbackImg };
};

const isEventStory = (title = '') => {
  const lower = String(title).toLowerCase();
  const blocked = [
    'murder', 'killed', 'arrest', 'police', 'court', 'bail', 'crime', 'theft',
    'scam', 'fraud', 'accident', 'dead', 'suicide', 'hiv', 'aids', 'hospital',
    'election', 'protest', 'strike', 'robbery',
  ];
  if (blocked.some((w) => lower.includes(w))) return false;
  const eventWords = [
    'festival', 'mahotsav', 'event', 'exhibition', 'concert', 'fair', 'mela', 'sangamam',
    'aarti', 'dev deepawali', 'dev diwali', 'shivaratri', 'shivratri', 'holi', 'chhath',
    'sankranti', 'buddha', 'sarnath', 'cultural', 'heritage', 'carnival', 'show',
    'workshop', 'expo', 'summit', 'conference', 'marathon', 'fest', 'kashiyatra',
    'dance', 'music', 'art', 'cruise', 'ghat', 'yatra', 'celebration',
    'महोत्सव', 'मेला', 'प्रदर्शनी', 'उत्सव', 'संगमम', 'आरती',
  ];
  return eventWords.some((w) => lower.includes(w));
};

const NEWS_TOPICS = [
  'All',
  'Festivals & Events',
  'Pilgrimage Circuit',
  'Sarnath & Heritage',
  'Concerts & Social',
  'City & BHU',
  'Tourism & Travel',
];

const FALLBACK_EVENTS_DATA = {
  city: 'Varanasi',
  feedLive: false,
  thisWeekEvents: [
    {
      title: 'Kashi Tamil Sangamam & Winter Cultural Season',
      eventDate: '2026-12-01 → 2026-12-15',
      source: 'Varanasi Festival Calendar',
      origin: 'CALENDAR',
      category: 'Festival & Culture',
      link: null,
    },
  ],
  nextWeekEvents: [
    {
      title: 'Evening Ganga Aarti & Winter Boat Rides at Dashashwamedh',
      eventDate: '2026-12-06 → 2026-12-13',
      source: 'Varanasi Cultural Guide',
      origin: 'CALENDAR',
      category: 'Festival & Culture',
      link: null,
    },
  ],
  upcomingEvents: [
    {
      name: 'Kashi Tamil Sangamam & Winter Peak',
      startDate: '2026-12-01',
      endDate: '2026-12-15',
      daysAway: 2,
      ongoing: false,
      category: 'Festival & Culture',
    },
    {
      name: 'Christmas & New Year in Kashi',
      startDate: '2026-12-24',
      endDate: '2027-01-02',
      daysAway: 25,
      ongoing: false,
      category: 'Festival & Culture',
    },
    {
      name: 'Makar Sankranti & Ganga Snan',
      startDate: '2027-01-14',
      endDate: '2027-01-15',
      daysAway: 46,
      ongoing: false,
      category: 'Festival & Culture',
    },
  ],
  newsFeed: [],
};

const VaranasiEventsSection = ({ onOpenCalendar }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('news');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [visibleNews, setVisibleNews] = useState(6);

  useEffect(() => {
    let mounted = true;
    getPublicVaranasiEvents()
      .then((res) => {
        if (mounted) {
          setData(res);
          if (!res?.newsFeed?.length) {
            setActiveTab('weekly');
          }
        }
      })
      .catch(() => {
        if (mounted) {
          setData(FALLBACK_EVENTS_DATA);
          setActiveTab('weekly');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const thisWeek = (data?.thisWeekEvents || []).filter(
    (e) => !isWeddingItem(e.title) && (e.origin === 'CALENDAR' || isEventStory(e.title))
  );
  const nextWeek = (data?.nextWeekEvents || []).filter(
    (e) => !isWeddingItem(e.title) && (e.origin === 'CALENDAR' || isEventStory(e.title))
  );
  const upcoming = (data?.upcomingEvents || []).filter((e) => !isWeddingItem(e.name));
  const confirmedMatches = (data?.matchEvents || []).filter(
    (m) => m && m.kind === 'SPORTS' && m.startsAt
  );
  const parseNewsTime = (raw) => {
    if (!raw) return 0;
    const ts = Date.parse(String(raw).trim().replace(/\s+IST$/i, ' +0530'));
    return Number.isNaN(ts) ? 0 : ts;
  };
  const newsFeed = (data?.newsFeed || [])
    .filter((n) => !isWeddingItem(n.title) && isEventStory(n.title))
    .sort((a, b) => parseNewsTime(b.publishedAt) - parseNewsTime(a.publishedAt));

  const filteredNews =
    selectedTopic === 'All'
      ? newsFeed
      : newsFeed.filter((item) => item.topic === selectedTopic);

  return (
    <section className="ve-section" id="varanasi-events">
      <div className="ve-container">
        <div className="ve-header">
          <span className="ve-eyebrow">
            <span className="ve-live-dot" />
            Live from Kashi
          </span>
          <h2 className="ve-title">Varanasi Events &amp; Festivals</h2>
          <div className="ve-header-line" />
          <p className="ve-desc">
            Discover upcoming Varanasi festivals, cultural exhibitions, ghat celebrations, and
            live events happening around Karuna Villa.
          </p>
        </div>

        {loading ? (
          <div className="ve-skeleton-grid">
            <div className="ve-skeleton-card" />
            <div className="ve-skeleton-card" />
            <div className="ve-skeleton-card" />
          </div>
        ) : (
          <>
            {confirmedMatches.length > 0 && (
              <div
                style={{
                  marginBottom: '2rem',
                  padding: '1.5rem',
                  borderRadius: '18px',
                  border: '1px solid rgba(212, 175, 55, 0.35)',
                  background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.92))',
                  color: '#f8fafc',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div style={{ flex: '1 1 320px' }}>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: '#eab308',
                      marginBottom: '0.4rem',
                    }}
                  >
                    Match Weekend at Karuna
                  </div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      color: '#ffffff',
                    }}
                  >
                    Cricket weekend stay: room, shared cab &amp; late dinner
                  </h3>
                  <p
                    style={{
                      margin: '0.5rem 0 0.75rem',
                      fontSize: '0.92rem',
                      color: '#cbd5e1',
                      lineHeight: 1.55,
                    }}
                  >
                    Heading to a cricket weekend in Varanasi? Stay in a calm homestay with arranged
                    shared cab transfers to the stadium and warm homestyle dinner waiting after the
                    match.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {confirmedMatches.slice(0, 3).map((m) => (
                      <span
                        key={m.id || `${m.title}-${m.startsAt}`}
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          padding: '0.3rem 0.7rem',
                          borderRadius: '999px',
                          background: 'rgba(255, 255, 255, 0.1)',
                          border: '1px solid rgba(255, 255, 255, 0.18)',
                          color: '#f1f5f9',
                        }}
                      >
                        {m.title} · {m.startsAt}
                        {m.endsAt && m.endsAt !== m.startsAt ? ` to ${m.endsAt}` : ''}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href="#booking"
                  style={{
                    padding: '0.75rem 1.35rem',
                    borderRadius: '999px',
                    background: '#d4af37',
                    color: '#0f172a',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Check Cricket Weekend Rooms
                </a>
              </div>
            )}

            <div className="ve-tabs" role="tablist" aria-label="Varanasi events views">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'news'}
                className={`ve-tab ${activeTab === 'news' ? 'active' : ''}`}
                onClick={() => setActiveTab('news')}
              >
                Live Event Highlights
                <span className="ve-tab-count">{newsFeed.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'weekly'}
                className={`ve-tab ${activeTab === 'weekly' ? 'active' : ''}`}
                onClick={() => setActiveTab('weekly')}
              >
                This &amp; Next Week
                <span className="ve-tab-count">{thisWeek.length + nextWeek.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'upcoming'}
                className={`ve-tab ${activeTab === 'upcoming' ? 'active' : ''}`}
                onClick={() => setActiveTab('upcoming')}
              >
                Upcoming Festivals
                <span className="ve-tab-count">{upcoming.length}</span>
              </button>
            </div>

            {activeTab === 'news' && (
              <>
                <div className="ve-topic-bar">
                  {NEWS_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`ve-topic-pill ${selectedTopic === topic ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedTopic(topic);
                        setVisibleNews(6);
                      }}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                {filteredNews.length === 0 ? (
                  <div className="ve-empty">No recent stories in this category right now.</div>
                ) : (
                  <>
                    <div className="ve-cards-grid">
                      {filteredNews.slice(0, visibleNews).map((item, i) => {
                        const { imgSrc, fallbackImg } = resolveCardImage(item, i);
                        return (
                          <article className="ve-photo-card" key={`news-${i}`}>
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ve-card-media"
                            >
                              <img
                                src={imgSrc}
                                alt={item.title}
                                loading="lazy"
                                onError={(e) => {
                                  if (e.currentTarget.src !== window.location.origin + fallbackImg) {
                                    e.currentTarget.src = fallbackImg;
                                  }
                                }}
                              />
                              <div className="ve-media-overlay">
                                <span className="ve-media-pill">{item.topic || 'Varanasi'}</span>
                                {item.publishedAt && (
                                  <span className="ve-media-date">
                                    {formatPubDate(item.publishedAt)}
                                  </span>
                                )}
                              </div>
                            </a>
                            <div className="ve-card-body">
                              <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ve-card-title"
                              >
                                {item.title}
                              </a>
                              <div className="ve-card-footer">
                                <span className="ve-source-name">{item.source}</span>
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ve-book-link"
                                >
                                  Read Story →
                                </a>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>

                    {filteredNews.length > visibleNews && (
                      <div className="ve-load-more-wrap">
                        <button
                          type="button"
                          className="ve-load-more-btn"
                          onClick={() => setVisibleNews((v) => v + 6)}
                        >
                          Load More Varanasi Stories
                        </button>
                      </div>
                    )}
                  </>
                )}
              </>
            )}

            {activeTab === 'weekly' && (
              <div className="ve-weekly-grid">
                <div className="ve-column">
                  <div className="ve-column-header">
                    <h3 className="ve-column-title">Happening This Week</h3>
                    <span className="ve-column-badge">Next 7 Days</span>
                  </div>
                  {thisWeek.length === 0 ? (
                    <div className="ve-empty">
                      A serene week in Varanasi — ideal for peaceful ghat mornings and Sarnath visits.
                    </div>
                  ) : (
                    <div className="ve-card-stack">
                      {thisWeek.slice(0, 6).map((ev, i) => {
                        const { imgSrc, fallbackImg } = resolveCardImage(ev, i);
                        return (
                          <article className="ve-weekly-row" key={`tw-${i}`}>
                            <div className="ve-weekly-thumb">
                              <img
                                src={imgSrc}
                                alt={ev.title}
                                loading="lazy"
                                onError={(e) => {
                                  if (e.currentTarget.src !== window.location.origin + fallbackImg) {
                                    e.currentTarget.src = fallbackImg;
                                  }
                                }}
                              />
                            </div>
                            <div className="ve-weekly-content">
                              <div className="ve-weekly-meta">
                                <span className="ve-category-pill">
                                  {ev.category || 'City Event'}
                                </span>
                                <span className="ve-date-pill">
                                  {formatDateRange(ev.eventDate)}
                                </span>
                              </div>
                              {ev.link ? (
                                <a
                                  href={ev.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ve-weekly-title"
                                >
                                  {ev.title} ↗
                                </a>
                              ) : (
                                <h4 className="ve-weekly-title">{ev.title}</h4>
                              )}
                              <div className="ve-weekly-foot">
                                <span>{ev.source}</span>
                                {onOpenCalendar && (
                                  <button
                                    type="button"
                                    className="ve-book-link"
                                    onClick={onOpenCalendar}
                                  >
                                    Check Dates →
                                  </button>
                                )}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="ve-column">
                  <div className="ve-column-header">
                    <h3 className="ve-column-title">Coming Next Week</h3>
                    <span className="ve-column-badge">Days 7–14</span>
                  </div>
                  {nextWeek.length === 0 ? (
                    <div className="ve-empty">
                      Explore Upcoming Festivals to plan your seasonal stay in Varanasi.
                    </div>
                  ) : (
                    <div className="ve-card-stack">
                      {nextWeek.slice(0, 6).map((ev, i) => {
                        const { imgSrc, fallbackImg } = resolveCardImage(ev, i + 3);
                        return (
                          <article className="ve-weekly-row" key={`nw-${i}`}>
                            <div className="ve-weekly-thumb">
                              <img
                                src={imgSrc}
                                alt={ev.title}
                                loading="lazy"
                                onError={(e) => {
                                  if (e.currentTarget.src !== window.location.origin + fallbackImg) {
                                    e.currentTarget.src = fallbackImg;
                                  }
                                }}
                              />
                            </div>
                            <div className="ve-weekly-content">
                              <div className="ve-weekly-meta">
                                <span className="ve-category-pill">
                                  {ev.category || 'City Event'}
                                </span>
                                <span className="ve-date-pill">
                                  {formatDateRange(ev.eventDate)}
                                </span>
                              </div>
                              {ev.link ? (
                                <a
                                  href={ev.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ve-weekly-title"
                                >
                                  {ev.title} ↗
                                </a>
                              ) : (
                                <h4 className="ve-weekly-title">{ev.title}</h4>
                              )}
                              <div className="ve-weekly-foot">
                                <span>{ev.source}</span>
                                {onOpenCalendar && (
                                  <button
                                    type="button"
                                    className="ve-book-link"
                                    onClick={onOpenCalendar}
                                  >
                                    Check Dates →
                                  </button>
                                )}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'upcoming' && (
              <div className="ve-cards-grid">
                {upcoming.map((ev, i) => {
                  const imgSrc = getFestivalImage(ev.name);
                  return (
                    <article className="ve-photo-card" key={`up-${i}`}>
                      <div className="ve-card-media">
                        <img
                          src={imgSrc}
                          alt={ev.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = '/images/varanasi-hero-custom.jpg';
                          }}
                        />
                        <div className="ve-media-overlay">
                          <span className="ve-media-pill">{ev.category}</span>
                          <span className="ve-media-date">
                            {ev.ongoing
                              ? 'Happening Now'
                              : ev.daysAway === 0
                              ? 'Today'
                              : `In ${ev.daysAway} days`}
                          </span>
                        </div>
                      </div>
                      <div className="ve-card-body">
                        <div>
                          <h4 className="ve-card-title">{ev.name}</h4>
                          <p className="ve-festival-blurb" style={{ marginTop: 8 }}>
                            {getFestivalBlurb(ev.name)}
                          </p>
                        </div>
                        <div className="ve-card-footer">
                          <span>
                            {formatShortDate(ev.startDate)}
                            {ev.endDate && ev.endDate !== ev.startDate
                              ? ` – ${formatShortDate(ev.endDate)}`
                              : ''}
                          </span>
                          {onOpenCalendar && (
                            <button
                              type="button"
                              className="ve-book-link"
                              onClick={onOpenCalendar}
                            >
                              Reserve Stay →
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {onOpenCalendar && (
              <div className="ve-cta-strip">
                <div className="ve-cta-text">
                  <h4>Planning Your Varanasi Getaway?</h4>
                  <p>
                    Book direct at Karuna Villa for serene private suites or the full 6,000 sq ft
                    villa — minutes from Sarnath &amp; Kashi Vishwanath.
                  </p>
                </div>
                <button type="button" className="ve-cta-btn" onClick={onOpenCalendar}>
                  Check Availability
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default VaranasiEventsSection;
