/**
 * Returns the active seasonal promo code:
 * - WINTER10 from November 20 through March 30 (inclusive)
 * - SUMMER10 for the rest of the year (March 31 through November 19)
 */
export const getActivePromoCode = (date = new Date()) => {
    const month = date.getMonth() + 1; // 1–12
    const day = date.getDate();        // 1–31

    const isWinter =
        (month === 11 && day >= 20) ||
        month === 12 ||
        month === 1 ||
        month === 2 ||
        (month === 3 && day <= 30);

    return isWinter ? 'WINTER10' : 'SUMMER10';
};
