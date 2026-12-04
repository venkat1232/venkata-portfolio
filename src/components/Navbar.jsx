import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data';
import { LogoMark } from './ui';
import { buttonClass } from '../buttons';

const useActiveSection = (ids) => {
    const [active, setActive] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [ids]);

    return active;
};

// Every section is tracked so the highlight clears when you scroll past the nav items.
const SECTION_IDS = [...new Set(["top", ...NAV_ITEMS.map((item) => item.id), "testimonials", "insights", "contact"])];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const active = useActiveSection(SECTION_IDS);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 24);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const handleKey = (e) => e.key === 'Escape' && setIsOpen(false);
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen]);

    return (
        <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
            <nav
                aria-label="Main"
                className={`max-w-5xl mx-auto flex items-center justify-between rounded-full border pl-2 pr-2 py-2 transition-all duration-500 ${
                    scrolled || isOpen
                        ? 'bg-stone-950/80 backdrop-blur-xl border-stone-800 shadow-2xl shadow-black/40'
                        : 'bg-transparent border-transparent'
                }`}
            >
                <a href="#top" aria-label="Venkata Jarugula, back to top" className="flex items-center gap-3 group pr-4">
                    <LogoMark size="w-9 h-9" className="text-sm group-hover:scale-105 transition-transform" />
                    <span className="font-bold tracking-tight text-white hidden sm:block">Venkata Jarugula</span>
                </a>

                <ul className="hidden lg:flex items-center gap-1">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                aria-current={active === item.id ? "true" : undefined}
                                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                                    active === item.id ? 'text-white' : 'text-stone-400 hover:text-orange-400'
                                }`}
                            >
                                {active === item.id && (
                                    <motion.span
                                        layoutId="nav-pill"
                                        className="absolute inset-0 rounded-full bg-stone-800/80"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                                    />
                                )}
                                <span className="relative">{item.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <a
                        href="#contact"
                        className={buttonClass("primary", "hidden sm:inline-flex")}
                    >
                        Let's talk
                    </a>
                    <button
                        type="button"
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full text-stone-200 hover:bg-stone-800 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="lg:hidden max-w-5xl mx-auto mt-2 rounded-3xl border border-stone-800 bg-stone-950/95 backdrop-blur-xl p-3"
                    >
                        <ul className="flex flex-col">
                            {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item) => (
                                <li key={item.id}>
                                    <a
                                        href={`#${item.id}`}
                                        onClick={() => setIsOpen(false)}
                                        className={`block px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                                            active === item.id ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-orange-400'
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
