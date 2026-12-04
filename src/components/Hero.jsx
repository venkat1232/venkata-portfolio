import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDownRight, MapPin, FileDown } from 'lucide-react';
import { PERSONAL_INFO, PLATFORMS, RESUME, isVisible } from '../data';
import { PlaceholderBadge, Accent } from './ui';
import { buttonClass, BUTTON_ICON } from '../buttons';

const JOBS = [
    { name: "Invoice_Extraction", platform: "UiPath IXP" },
    { name: "Claims_Triage", platform: "Agent Builder" },
    { name: "KYC_Review", platform: "Blue Prism" },
    { name: "Loan_Servicing", platform: "Maestro" }
];

const STATUS_STYLES = {
    done: { label: "Completed", dot: "bg-green-500", text: "text-stone-500" },
    running: { label: "Running", dot: "bg-orange-500 animate-pulse", text: "text-orange-400" },
    queued: { label: "Queued", dot: "bg-stone-600", text: "text-stone-600" }
};

const OrchestratorPanel = () => {
    const [activeJob, setActiveJob] = useState(1);

    useEffect(() => {
        const timer = setInterval(() => setActiveJob((i) => (i + 1) % (JOBS.length + 1)), 2200);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative rounded-2xl border border-white/10 bg-stone-950/80 backdrop-blur-xl p-4 shadow-2xl shadow-black/60" aria-hidden="true">
            <div className="absolute inset-x-6 -top-px h-px glow-line"></div>
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-stone-800">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-stone-400">Orchestrator</span>
                </div>
                <span className="font-mono text-[11px] text-stone-600">digital_workforce</span>
            </div>
            <ul className="space-y-2.5">
                {JOBS.map((job, i) => {
                    const status = i < activeJob ? "done" : i === activeJob ? "running" : "queued";
                    const style = STATUS_STYLES[status];
                    return (
                        <li key={job.name} className="relative font-mono text-xs">
                            <div className="flex items-center justify-between gap-3">
                                <span className="flex items-center gap-2 min-w-0">
                                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`}></span>
                                    <span className="text-stone-300 truncate">{job.name}</span>
                                </span>
                                <span className="flex items-center gap-3 shrink-0">
                                    <span className="text-stone-600 hidden sm:inline">{job.platform}</span>
                                    <span className={`w-[72px] text-right ${style.text}`}>{style.label}</span>
                                </span>
                            </div>
                            <div className="mt-1.5 ml-3.5 h-px bg-stone-800/80 overflow-hidden">
                                {status === "running" && (
                                    <div key={activeJob} className="h-full origin-left bg-gradient-to-r from-orange-500 to-rose-500 animate-progress"></div>
                                )}
                                {status === "done" && <div className="h-full bg-stone-700"></div>}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

const Hero = () => (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40 pb-20">
        <div className="absolute inset-0 pointer-events-none fade-bottom" aria-hidden="true">
            <div className="absolute top-[-15%] right-[-10%] w-[760px] h-[760px] max-w-[150vw] bg-orange-600/15 rounded-full blur-[130px] opacity-50 animate-float-slow"></div>
            <div className="absolute top-[30%] right-[25%] w-[380px] h-[380px] max-w-[100vw] bg-rose-600/10 rounded-full blur-[110px] animate-float-slower"></div>
            <div className="absolute bottom-[-20%] left-[-15%] w-[640px] h-[640px] max-w-[150vw] bg-rose-900/25 rounded-full blur-[130px] opacity-40 animate-float-slower"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 lg:gap-12 items-center">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
            >
                <div className="flex flex-wrap items-center gap-3 mb-8">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900/60 border border-stone-800 text-xs font-medium text-stone-300 uppercase tracking-widest">
                        <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                        Open for Consulting
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 uppercase tracking-widest">
                        <MapPin size={14} aria-hidden="true" /> {PERSONAL_INFO.location}
                    </span>
                </div>

                <p className="font-mono text-sm text-stone-500 mb-4">{PERSONAL_INFO.name} — {PERSONAL_INFO.title}</p>

                <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[5.5rem] font-bold text-white tracking-tight mb-8">
                    Architecting the <Accent gradient>Digital Workforce.</Accent>
                </h1>

                <p className="text-lg md:text-xl text-stone-400 max-w-xl leading-relaxed font-light mb-10">
                    {PERSONAL_INFO.tagline} I bridge the gap between complex business processes and resilient, scalable automation.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                    <a href="#projects" className={buttonClass("primary", "group")}>
                        View my work
                        <ArrowRight size={BUTTON_ICON} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </a>
                    <a href="#contact" className={buttonClass("secondary", "group")}>
                        Start a project
                        <ArrowDownRight size={BUTTON_ICON} className="group-hover:rotate-[-45deg] transition-transform" aria-hidden="true" />
                    </a>
                    {isVisible(RESUME) && (
                        <a href={RESUME.href} download={RESUME.fileName} className={buttonClass("secondary")}>
                            <FileDown size={BUTTON_ICON} aria-hidden="true" /> {RESUME.label}
                        </a>
                    )}
                    <PlaceholderBadge item={RESUME} />
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 relative max-w-md w-full mx-auto lg:max-w-none"
            >
                <div className="absolute -inset-8 bg-gradient-to-tr from-orange-600/25 to-rose-600/20 rounded-[3rem] blur-3xl" aria-hidden="true"></div>
                <div className="relative p-px rounded-[2rem] bg-gradient-to-br from-orange-400/60 via-stone-700/60 to-rose-500/40">
                    <div className="relative aspect-[4/5] rounded-[calc(2rem-1px)] overflow-hidden bg-stone-900 group">
                        <img
                            src="/profile.jpg"
                            alt={`Portrait of ${PERSONAL_INFO.name}`}
                            width="480"
                            height="600"
                            fetchPriority="high"
                            className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent pointer-events-none"></div>
                        <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay pointer-events-none group-hover:opacity-0 transition-opacity duration-700"></div>
                    </div>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.7 }}
                    className="absolute -bottom-8 left-4 right-4 lg:-left-6 lg:right-6 xl:-left-16 xl:right-12"
                >
                    <OrchestratorPanel />
                </motion.div>
            </motion.div>
        </div>

        <div className="relative mt-28 border-y border-stone-800/60 bg-stone-900/20 py-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {[0, 1].map((copy) => (
                    <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? "true" : undefined}>
                        {PLATFORMS.map((platform) => (
                            <li key={platform} className="flex items-center gap-10 pr-10 text-lg text-stone-500 font-medium whitespace-nowrap hover:text-stone-300 transition-colors">
                                {platform}
                                <span className="text-orange-500/50 text-sm" aria-hidden="true">✦</span>
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    </section>
);

export default Hero;
