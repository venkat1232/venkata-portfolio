import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, CheckCircle, MapPin, Send, CalendarDays, FileDown, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO, BOOKING, RESUME, isVisible } from '../data';
import { Reveal, PlaceholderBadge, Accent } from './ui';
import { BookingInline } from './Booking';
import { buttonClass, BUTTON_ICON } from '../buttons';

const inputClass = "w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-white placeholder:text-stone-600 focus:outline-none focus:border-orange-500 transition-colors disabled:opacity-50";
const labelClass = "block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2";

const copyWithFallback = (text) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
};

const Contact = () => {
    const [copied, setCopied] = useState(false);
    const [formStatus, setFormStatus] = useState("idle");
    const [mode, setMode] = useState("message");
    const [prefill, setPrefill] = useState({ name: "", email: "" });
    const formRef = useRef(null);
    const calendarRef = useRef(null);
    const scrollToCalendar = useRef(false);
    const showBooking = isVisible(BOOKING);
    const showCalendar = mode === "book" && showBooking;
    const showForm = !showCalendar && formStatus !== "success";

    // Carry over anything already typed into the form so the booking form doesn't ask for it again.
    const switchMode = (next) => {
        if (next === "book" && formRef.current) {
            const { name, email } = formRef.current.elements;
            setPrefill({ name: name.value.trim(), email: email.value.trim() });
        }
        setMode(next);
    };

    const openCalendar = () => {
        scrollToCalendar.current = true;
        switchMode("book");
    };

    // The calendar row only exists after the switch renders, so scroll to it afterwards.
    useEffect(() => {
        if (mode !== "book" || !scrollToCalendar.current) return;
        scrollToCalendar.current = false;
        calendarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, [mode]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(PERSONAL_INFO.email);
        } catch {
            copyWithFallback(PERSONAL_INFO.email);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setFormStatus("submitting");

        try {
            // Set VITE_FORMSPREE_ID in a .env file to override the default form ID
            const formId = import.meta.env.VITE_FORMSPREE_ID || 'mqajawjn';

            const response = await fetch(`https://formspree.io/f/${formId}`, {
                method: "POST",
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                setFormStatus("success");
                form.reset();
            } else {
                setFormStatus("error");
            }
        } catch {
            setFormStatus("error");
        }
    };

    const submitting = formStatus === "submitting";

    return (
        <section id="contact" className="pt-28 md:pt-36 pb-20 md:pb-24 relative overflow-hidden divider-top">
            <div className="absolute inset-0 pointer-events-none fade-edges-y" aria-hidden="true">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] max-w-[150vw] bg-orange-600/10 rounded-full blur-[140px]"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6">
                <Reveal className="relative p-px rounded-[2.5rem] bg-gradient-to-b from-stone-700/80 via-stone-800/60 to-stone-900/40 shadow-2xl shadow-black/40">
                    <div className="absolute inset-x-16 top-0 h-px glow-line" aria-hidden="true"></div>
                    <div className="rounded-[calc(2.5rem-1px)] bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                        {/* Two rows shared by both columns: content on top, buttons below. Sharing the button row keeps
                            "Book a 30-min call" and "Send Message" level at every screen width. On phones the parts
                            stack in reading order: intro, its buttons, the form, then the form's button. */}
                        <div className="min-w-0 px-6 sm:px-12 lg:px-16 pt-8 sm:pt-12 lg:pt-16 lg:col-start-1 lg:row-start-1">
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-500 mb-5 flex items-center gap-3">
                                <span className="text-stone-600">06</span>
                                <span className="h-px w-8 bg-orange-500/50" aria-hidden="true"></span>
                                Contact
                            </p>
                            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white tracking-tight leading-[1.05]">
                                Let's automate the <Accent gradient>extraordinary.</Accent>
                            </h2>
                            <p className="mt-6 text-lg text-stone-400 font-light max-w-md">
                                Available for CoE leadership, RPA and agentic automation architecture, and Blue Prism to UiPath migrations.
                            </p>

                            <div className="mt-10 space-y-4">
                                <div className="flex items-center gap-3 p-1.5 pl-5 rounded-full border border-stone-800 bg-stone-950/60">
                                    <a href={`mailto:${PERSONAL_INFO.email}`} className="flex-1 min-w-0 truncate text-stone-200 font-medium hover:text-orange-400 transition-colors">
                                        {PERSONAL_INFO.email}
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        aria-label={copied ? "Email copied" : "Copy email address"}
                                        className={buttonClass("secondary", "shrink-0")}
                                    >
                                        {copied ? <Check size={BUTTON_ICON} aria-hidden="true" /> : <Copy size={BUTTON_ICON} aria-hidden="true" />}
                                        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                                    </button>
                                </div>
                                <p className="flex items-center gap-2 text-sm text-stone-500 pl-1">
                                    <MapPin size={16} aria-hidden="true" /> Based in {PERSONAL_INFO.location}
                                </p>
                            </div>

                        </div>

                        <div className="min-w-0 px-6 sm:px-12 lg:px-16 pt-8 pb-8 sm:pb-12 lg:pb-16 lg:col-start-1 lg:row-start-2">
                            {(isVisible(BOOKING) || isVisible(RESUME)) && (
                                <div className="flex flex-wrap gap-3">
                                    {isVisible(BOOKING) && (
                                        <span className="inline-flex flex-col items-start gap-2">
                                            <button
                                                type="button"
                                                onClick={openCalendar}
                                                className={buttonClass("primary")}
                                            >
                                                <CalendarDays size={BUTTON_ICON} aria-hidden="true" /> {BOOKING.label}
                                            </button>
                                            <PlaceholderBadge item={BOOKING} />
                                        </span>
                                    )}
                                    {isVisible(RESUME) && (
                                        <span className="inline-flex flex-col items-start gap-2">
                                            <a
                                                href={RESUME.href}
                                                download={RESUME.fileName}
                                                className={buttonClass("secondary")}
                                            >
                                                <FileDown size={BUTTON_ICON} aria-hidden="true" /> {RESUME.label}
                                            </a>
                                            <PlaceholderBadge item={RESUME} />
                                        </span>
                                    )}
                                </div>
                            )}


                        </div>

                        <div className="min-w-0 px-6 sm:px-12 lg:px-16 pt-8 sm:pt-12 lg:pt-16 flex flex-col border-t lg:border-t-0 bg-stone-950/40 lg:border-l border-stone-800 lg:col-start-2 lg:row-start-1">
                            {showBooking && (
                                <div className="mb-8 flex flex-wrap items-center gap-3">
                                    <div role="group" aria-label="How would you like to get in touch?" className="inline-flex p-1 rounded-full border border-stone-800 bg-stone-950/60">
                                        {[
                                            { id: "message", label: "Send a message", icon: Send },
                                            { id: "book", label: "Book a call", icon: CalendarDays }
                                        ].map((option) => {
                                            const Icon = option.icon;
                                            const selected = mode === option.id;
                                            return (
                                                <button
                                                    key={option.id}
                                                    type="button"
                                                    aria-pressed={selected}
                                                    onClick={() => switchMode(option.id)}
                                                    className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                                                        selected ? 'bg-stone-800 text-white shadow-inner shadow-white/5' : 'text-stone-400 hover:text-orange-400'
                                                    }`}
                                                >
                                                    <Icon size={15} className="hidden sm:block" aria-hidden="true" /> {option.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <PlaceholderBadge item={BOOKING} />
                                </div>
                            )}

                            {mode === "book" && showBooking && (
                                <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6 md:p-8">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-500">{BOOKING.title}</p>
                                    <h3 className="mt-3 text-2xl font-bold text-white">Pick a time that works for you</h3>
                                    <ul className="mt-6 space-y-3">
                                        {BOOKING.details.map((detail) => (
                                            <li key={detail} className="flex items-center gap-3 text-stone-300">
                                                <Check size={16} className="text-orange-500 shrink-0" aria-hidden="true" />
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-stone-400">
                                        <ArrowDown size={16} className="text-orange-500 animate-bounce" aria-hidden="true" />
                                        Choose a date and time below
                                    </p>
                                </div>
                            )}

                            {/* The form stays mounted while the calendar shows, so switching back keeps what was typed. */}
                            <div className={`${showCalendar ? "hidden" : "flex"} flex-1 flex-col`}>
                                {formStatus === "success" ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex-1 flex flex-col items-center justify-center text-center py-12"
                                        role="status"
                                    >
                                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-5 text-green-500">
                                            <CheckCircle size={32} aria-hidden="true" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">Received your message!</h3>
                                        <p className="text-stone-400">Thanks for reaching out. I'll get back to you shortly.</p>
                                        <button
                                            type="button"
                                            onClick={() => setFormStatus("idle")}
                                            className={buttonClass("secondary", "mt-8")}
                                        >
                                            Send another message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form id="contact-form" ref={formRef} onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
                                        <h3 className="text-xl font-bold text-white">Tell me about your project</h3>
                                        <input type="hidden" name="_subject" value="New inquiry from vkjarugula.com" />
                                        {/* Honeypot: hidden from people, filled in by spam bots, rejected by Formspree */}
                                        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label htmlFor="contact-name" className={labelClass}>Name</label>
                                                <input id="contact-name" type="text" name="name" autoComplete="name" required disabled={submitting} className={inputClass} placeholder="Your Name" />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-email" className={labelClass}>Email</label>
                                                <input id="contact-email" type="email" name="email" autoComplete="email" required disabled={submitting} className={inputClass} placeholder="your@email.com" />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="contact-company" className={labelClass}>Company <span className="normal-case tracking-normal font-normal text-stone-600">(optional)</span></label>
                                            <input id="contact-company" type="text" name="company" autoComplete="organization" disabled={submitting} className={inputClass} placeholder="Where you work" />
                                        </div>
                                        <div className="flex-1 flex flex-col">
                                            <label htmlFor="contact-message" className={labelClass}>Message</label>
                                            <textarea id="contact-message" name="message" rows="5" required disabled={submitting} className={`${inputClass} flex-1 min-h-[8rem] resize-none`} placeholder="Tell me about your automation needs..."></textarea>
                                        </div>

                                        {formStatus === "error" && (
                                            <p className="text-red-500 text-sm" role="alert">
                                                Something went wrong. Please try again or email me directly at{" "}
                                                <a href={`mailto:${PERSONAL_INFO.email}`} className="underline">{PERSONAL_INFO.email}</a>.
                                            </p>
                                        )}
                                    </form>
                                )}
                            </div>
                        </div>

                        <div className="min-w-0 px-6 sm:px-12 lg:px-16 pt-8 pb-8 sm:pb-12 lg:pb-16 bg-stone-950/40 lg:border-l border-stone-800 lg:col-start-2 lg:row-start-2">
                            {showForm && (
                                <div className="flex justify-center">
                                    <button
                                        type="submit"
                                        form="contact-form"
                                        disabled={submitting}
                                        className={buttonClass("primary", "group")}
                                    >
                                        {submitting ? "Sending..." : "Send Message"}
                                        {!submitting && <Send size={BUTTON_ICON} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />}
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Full panel width, so Cal.com uses its desktop layout instead of the stacked phone layout. */}
                        {mode === "book" && showBooking && (
                            <div ref={calendarRef} className="scroll-mt-24 lg:col-span-2 lg:row-start-3 border-t border-stone-800 bg-stone-950/40 p-3 sm:p-6">
                                <BookingInline name={prefill.name} email={prefill.email} />
                            </div>
                        )}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Contact;
