import { useEffect, useRef, useState } from 'react';
import { CalendarDays, ArrowUpRight } from 'lucide-react';
import { BOOKING } from '../data';
import { loadCal, openCalPopup, mountCalInline } from '../cal';
import { buttonClass, BUTTON_ICON } from '../buttons';

const preload = () => loadCal().catch(() => {});

// Opens the Cal.com scheduler in a popup. It stays a real link, so modified clicks
// (new tab/window) and visitors without JavaScript still reach the booking page directly.
export const BookingButton = ({ className = "", iconSize = 16 }) => (
    <a
        href={BOOKING.url}
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={preload}
        onFocus={preload}
        onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            openCalPopup(BOOKING.url);
        }}
        className={className}
    >
        <CalendarDays size={iconSize} aria-hidden="true" /> {BOOKING.label}
    </a>
);

// Cal.com's inline scheduler, prefilled with whatever the visitor already typed into the contact form.
export const BookingInline = ({ name = "", email = "" }) => {
    const containerRef = useRef(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        let cancelled = false;

        loadCal()
            .then(() => {
                if (!cancelled) return mountCalInline(BOOKING.url, container, { name, email });
            })
            .catch(() => {
                if (!cancelled) setFailed(true);
            });

        return () => {
            cancelled = true;
            container.replaceChildren();
        };
    }, [name, email]);

    if (failed) {
        return (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center gap-4 rounded-2xl border border-stone-800 bg-stone-900/40 p-8">
                <CalendarDays size={28} className="text-orange-500" aria-hidden="true" />
                <p className="text-stone-400">The calendar couldn't load here, possibly because of a content blocker.</p>
                <a
                    href={BOOKING.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("primary")}
                >
                    Open the booking page on Cal.com <ArrowUpRight size={BUTTON_ICON} aria-hidden="true" />
                </a>
            </div>
        );
    }

    return (
        <div
            ref={containerRef}
            role="region"
            aria-label="Meeting scheduler"
            className="w-full min-h-[560px]"
        />
    );
};
