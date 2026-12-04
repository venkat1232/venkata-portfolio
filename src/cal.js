// Cal.com's official embed (https://cal.com/embed), loaded on demand so visitors who never open the
// scheduler don't download Cal.com's script.
const EMBED_SRC = 'https://app.cal.com/embed/embed.js';
const NAMESPACE = 'booking';

// Dark theme in the site's palette: a stone-900 panel with stone-800 cells and borders, orange-600 brand color.
const UI_CONFIG = {
    theme: 'dark',
    layout: 'month_view',
    hideEventTypeDetails: false,
    cssVarsPerTheme: {
        dark: {
            'cal-brand': '#ea580c',
            'cal-brand-emphasis': '#f97316',
            'cal-brand-text': '#ffffff',
            'cal-bg': '#1c1917',
            'cal-bg-muted': '#1c1917',
            'cal-bg-subtle': '#292524',
            'cal-bg-emphasis': '#292524',
            'cal-border': '#44403c',
            'cal-border-subtle': '#292524',
            'cal-text': '#e7e5e4',
            'cal-text-emphasis': '#fafaf9',
            'cal-text-subtle': '#a8a29e',
            'cal-text-muted': '#78716c'
        }
    }
};

// Cal.com's embed bootstrap snippet: defines window.Cal and queues calls until embed.js has loaded.
const installBootstrap = () => {
    (function (C, A, L) {
        const p = (a, ar) => a.q.push(ar);
        const d = C.document;
        C.Cal = C.Cal || function () {
            const cal = C.Cal;
            const ar = arguments;
            if (!cal.loaded) {
                cal.ns = {};
                cal.q = cal.q || [];
                d.head.appendChild(d.createElement('script')).src = A;
                cal.loaded = true;
            }
            if (ar[0] === L) {
                const api = function () { p(api, arguments); };
                const namespace = ar[1];
                api.q = api.q || [];
                if (typeof namespace === 'string') {
                    cal.ns[namespace] = cal.ns[namespace] || api;
                    p(cal.ns[namespace], ar);
                    p(cal, ['initNamespace', namespace]);
                } else {
                    p(cal, ar);
                }
                return;
            }
            p(cal, ar);
        };
    })(window, EMBED_SRC, 'init');
};

let loading = null;

// Resolves with the namespaced Cal API once embed.js has loaded; rejects if it's blocked.
export const loadCal = () => {
    if (loading) return loading;

    loading = new Promise((resolve, reject) => {
        installBootstrap();
        window.Cal('init', NAMESPACE, { origin: 'https://cal.com' });
        const api = window.Cal.ns[NAMESPACE];
        api('ui', UI_CONFIG);

        const script = document.querySelector(`script[src="${EMBED_SRC}"]`);
        // Already loaded earlier (e.g. after a dev hot reload): its load event won't fire again.
        if (script.dataset.loaded) {
            resolve(api);
            return;
        }
        script.addEventListener('load', () => {
            script.dataset.loaded = 'true';
            resolve(api);
        }, { once: true });
        script.addEventListener('error', () => {
            // Reset so a later attempt (e.g. after a content blocker is disabled) starts clean.
            script.remove();
            delete window.Cal;
            loading = null;
            reject(new Error('Cal.com embed failed to load'));
        }, { once: true });
    });
    return loading;
};

// "venkatajarugula/30min" from "https://cal.com/venkatajarugula/30min".
const calLinkFrom = (url) => new URL(url).pathname.replace(/^\/+/, '');

const bookingConfig = ({ name, email } = {}) => ({
    theme: 'dark',
    layout: 'month_view',
    ...(name && { name }),
    ...(email && { email })
});

export const openCalPopup = async (url) => {
    try {
        const cal = await loadCal();
        cal('modal', { calLink: calLinkFrom(url), config: bookingConfig() });
    } catch {
        // Blocked or offline: fall back to the Cal.com booking page.
        if (!window.open(url, '_blank', 'noopener')) window.location.assign(url);
    }
};

export const mountCalInline = async (url, element, prefill) => {
    const cal = await loadCal();
    cal('inline', { calLink: calLinkFrom(url), elementOrSelector: element, config: bookingConfig(prefill) });
};
