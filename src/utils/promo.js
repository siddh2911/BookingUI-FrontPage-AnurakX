/**
 * Returns the active promo code (always 10% off).
 * Automatically switches to the matching festival code during major Varanasi / Indian festivals,
 * and falls back to WINTER10 (Nov 20 – Mar 30) or SUMMER10 (Mar 31 – Nov 19) otherwise.
 */

const buildFestivalWindows = (year) => [
    {
        code: 'NEWYEAR10',
        label: 'Christmas & New Year',
        start: [year, 1, 1],
        end: [year, 1, 3],
    },
    {
        code: 'SANKRANTI10',
        label: 'Makar Sankranti',
        start: [year, 1, 7],
        end: [year, 1, 16],
    },
    {
        code: 'REPUBLIC10',
        label: 'Republic Day',
        start: [year, 1, 20],
        end: [year, 1, 27],
    },
    {
        code: 'SHIVRATRI10',
        label: 'Maha Shivaratri',
        start: year === 2027 ? [year, 1, 30] : [year, 2, 8],
        end: year === 2027 ? [year, 2, 8] : [year, 2, 17],
    },
    {
        code: 'HOLI10',
        label: 'Holi in Varanasi',
        start: year === 2027 ? [year, 3, 12] : [year, 2, 26],
        end: year === 2027 ? [year, 3, 24] : [year, 3, 6],
    },
    ...(year === 2026
        ? [
              {
                  code: 'HOLI10',
                  label: 'Rangbhari Ekadashi & Masan Holi',
                  start: [2026, 3, 22],
                  end: [2026, 3, 31],
              },
          ]
        : []),
    {
        code: 'BUDDHA10',
        label: 'Buddha Purnima (Sarnath)',
        start: year === 2027 ? [year, 5, 13] : [year, 4, 25],
        end: year === 2027 ? [year, 5, 22] : [year, 5, 3],
    },
    {
        code: 'GANGA10',
        label: 'Ganga Dussehra',
        start: year === 2027 ? [year, 6, 7] : [year, 6, 18],
        end: year === 2027 ? [year, 6, 16] : [year, 6, 26],
    },
    {
        code: 'SAWAN10',
        label: 'Sawan in Kashi',
        start: [year, 7, 20],
        end: [year, 8, 12],
    },
    {
        code: 'FREEDOM10',
        label: 'Independence Day',
        start: [year, 8, 13],
        end: [year, 8, 17],
    },
    {
        code: 'NAVRATRI10',
        label: 'Navratri & Dussehra',
        start: year === 2026 ? [year, 10, 10] : [year, 9, 30],
        end: year === 2026 ? [year, 10, 21] : [year, 10, 11],
    },
    {
        code: 'DIWALI10',
        label: 'Diwali Festival',
        start: year === 2026 ? [year, 11, 1] : [year, 10, 22],
        end: year === 2026 ? [year, 11, 11] : [year, 10, 31],
    },
    {
        code: 'CHHATH10',
        label: 'Chhath Puja',
        start: year === 2026 ? [year, 11, 12] : [year, 11, 1],
        end: year === 2026 ? [year, 11, 17] : [year, 11, 7],
    },
    {
        code: 'DEVDIWALI10',
        label: 'Dev Deepawali',
        start: year === 2026 ? [year, 11, 18] : [year, 11, 8],
        end: year === 2026 ? [year, 11, 26] : [year, 11, 16],
    },
    {
        code: 'SANGAMAM10',
        label: 'Kashi Tamil Sangamam',
        start: [year, 11, 27],
        end: [year, 12, 15],
    },
    {
        code: 'NEWYEAR10',
        label: 'Christmas & New Year',
        start: [year, 12, 16],
        end: [year, 12, 31],
    },
];

export const ALL_PROMO_CODES = new Set([
    'WINTER10',
    'SUMMER10',
    'NEWYEAR10',
    'SANKRANTI10',
    'REPUBLIC10',
    'SHIVRATRI10',
    'HOLI10',
    'BUDDHA10',
    'GANGA10',
    'SAWAN10',
    'FREEDOM10',
    'NAVRATRI10',
    'DIWALI10',
    'CHHATH10',
    'DEVDIWALI10',
    'SANGAMAM10',
]);

const toDayValue = (y, m, d) => y * 10000 + m * 100 + d;

export const getActivePromoInfo = (date = new Date()) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const current = toDayValue(year, month, day);

    const windows = buildFestivalWindows(year);
    for (const w of windows) {
        const s = toDayValue(w.start[0], w.start[1], w.start[2]);
        const e = toDayValue(w.end[0], w.end[1], w.end[2]);
        if (current >= s && current <= e) {
            return {
                code: w.code,
                label: w.label,
                discountPct: 10,
                isFestival: true,
            };
        }
    }

    const isWinter =
        (month === 11 && day >= 20) ||
        month === 12 ||
        month === 1 ||
        month === 2 ||
        (month === 3 && day <= 30);

    return {
        code: isWinter ? 'WINTER10' : 'SUMMER10',
        label: isWinter ? 'Winter Stay' : 'Summer Stay',
        discountPct: 10,
        isFestival: false,
    };
};

export const getActivePromoCode = (date = new Date()) => getActivePromoInfo(date).code;
