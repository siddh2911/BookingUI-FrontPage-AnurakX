import { hasAnalyticsConsent } from './dpdpConsent';

let initialized = false;

export const initClarity = () => {
    if (initialized || typeof window === 'undefined' || typeof document === 'undefined') {
        return;
    }

    // DPDP Act 2023 (Section 6): never load third-party analytics before explicit consent
    if (!hasAnalyticsConsent()) {
        return;
    }

    const projectId = import.meta.env?.VITE_CLARITY_PROJECT_ID?.trim();
    if (!projectId) {
        return;
    }

    const isLocalHost =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';
    const allowLocal = import.meta.env?.VITE_CLARITY_ENABLE_LOCAL === 'true';

    if (isLocalHost && !allowLocal) {
        return;
    }

    initialized = true;

    (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () {
            (c[a].q = c[a].q || []).push(arguments);
        };
        t = l.createElement(r);
        t.async = 1;
        t.src = 'https://www.clarity.ms/tag/' + i;
        y = l.getElementsByTagName(r)[0];
        y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', projectId);

    try {
        window.clarity('consent', true);
    } catch {
        // ignore
    }
};

export const trackClarityEvent = (eventName, tags = {}) => {
    if (!hasAnalyticsConsent()) {
        return;
    }
    if (typeof window === 'undefined' || typeof window.clarity !== 'function') {
        return;
    }
    try {
        Object.entries(tags).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                window.clarity('set', key, String(value));
            }
        });
        window.clarity('event', eventName);
    } catch {
        // Ignore analytics errors so user flows are never disrupted
    }
};
