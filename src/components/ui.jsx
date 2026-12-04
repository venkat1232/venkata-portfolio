import { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

export const LogoMark = ({ size = "w-10 h-10", className = "" }) => (
    <div className={`${size} bg-gradient-to-tr from-orange-600 to-rose-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-orange-900/20 ${className}`}>
        V.
    </div>
);

export const Reveal = ({ children, delay = 0, y = 24, className = "", as = "div" }) => {
    const Component = motion[as];
    return (
        <Component
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </Component>
    );
};

export const SectionHeading = ({ index, label, title, children, className = "" }) => (
    <div className={`max-w-3xl ${className}`}>
        <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-500 mb-5 flex items-center gap-3">
                {index && <span className="text-stone-600">{index}</span>}
                <span className="h-px w-8 bg-orange-500/50" aria-hidden="true"></span>
                {label}
            </p>
        </Reveal>
        <Reveal delay={0.05}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 leading-[1.1] tracking-tight">
                {title}
            </h2>
        </Reveal>
        {children && (
            <Reveal delay={0.1}>
                <p className="mt-6 text-lg text-stone-400 leading-relaxed font-light">{children}</p>
            </Reveal>
        )}
    </div>
);

// Shown only in dev for entries marked `placeholder: true` in src/data.js.
export const PlaceholderBadge = ({ item, className = "" }) =>
    item?.placeholder ? (
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full border border-dashed border-orange-500/60 bg-stone-950/90 font-mono text-[10px] uppercase tracking-wider text-orange-400 whitespace-nowrap ${className}`}>
            Placeholder · edit src/data.js
        </span>
    ) : null;

// Serif-italic accent for a word or two inside a heading.
export const Accent = ({ children, gradient = false }) => (
    <em
        className={`font-serif italic font-normal tracking-normal text-[1.1em] leading-none pr-[0.06em] ${
            gradient
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-400 to-orange-400 animate-gradient bg-300%'
                : 'text-stone-400'
        }`}
    >
        {children}
    </em>
);

// Counts up to a value like "11+" when scrolled into view.
export const CountUp = ({ value }) => {
    const [, digits, suffix = ""] = /^(\d+)(.*)$/.exec(value) ?? [];
    const target = digits ? Number(digits) : null;
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const reduceMotion = useReducedMotion();
    const [current, setCurrent] = useState(target === null || reduceMotion ? target : 0);

    useEffect(() => {
        if (target === null || reduceMotion || !inView) return;
        const controls = animate(0, target, {
            duration: 1.6,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => setCurrent(Math.round(v))
        });
        return () => controls.stop();
    }, [inView, target, reduceMotion]);

    if (target === null) return value;
    return (
        <span ref={ref}>
            <span className="sr-only">{value}</span>
            <span aria-hidden="true">{current}{suffix}</span>
        </span>
    );
};

// Native <dialog> modal: the browser handles focus trapping, Escape to close, and returning focus.
// Clicking the backdrop, or any element inside marked `data-modal-close`, closes it.
export const Modal = ({ labelledBy, closeLabel = "Close", onClose, className = "max-w-4xl", children }) => {
    const ref = useRef(null);

    useEffect(() => {
        ref.current.showModal();
        const root = document.documentElement;
        root.style.overflow = 'hidden';
        return () => {
            root.style.overflow = '';
        };
    }, []);

    const handleClick = (e) => {
        if (e.target !== e.currentTarget && !e.target.closest('[data-modal-close]')) return;
        // Unlock scrolling right away so an in-page link that closes the dialog can still scroll.
        document.documentElement.style.overflow = '';
        e.currentTarget.close();
    };

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={handleClick}
            aria-labelledby={labelledBy}
            className={`m-auto w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] p-0 rounded-[2rem] border border-stone-800 bg-stone-950 text-stone-200 shadow-2xl backdrop:bg-stone-950/80 backdrop:backdrop-blur-sm ${className}`}
        >
            <div className="relative">
                <button
                    type="button"
                    data-modal-close
                    aria-label={closeLabel}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-950/80 backdrop-blur border border-stone-800 flex items-center justify-center text-stone-300 hover:text-white hover:border-orange-500/50 transition-colors"
                >
                    <X size={18} aria-hidden="true" />
                </button>
                {children}
            </div>
        </dialog>
    );
};
