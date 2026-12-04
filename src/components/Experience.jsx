import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCE } from '../data';
import { Reveal, SectionHeading, Accent } from './ui';
import { buttonClass, BUTTON_ICON } from '../buttons';

const Highlight = ({ text }) => {
    const [label, ...rest] = text.split(': ');
    if (!rest.length) return text;
    return (
        <>
            <strong className="font-semibold text-stone-200">{label}:</strong> {rest.join(': ')}
        </>
    );
};

const ExperienceItem = ({ exp, isCurrent, defaultOpen }) => {
    const [open, setOpen] = useState(defaultOpen);
    const panelId = `exp-highlights-${exp.id}`;

    return (
        <Reveal as="li" className="relative pl-10 md:pl-16">
            <span className="absolute left-0 top-8 w-[15px] h-[15px]" aria-hidden="true">
                {isCurrent && <span className="absolute inset-0 rounded-full bg-orange-500/50 animate-ping"></span>}
                <span className={`relative block w-full h-full rounded-full border-2 border-orange-500 ${isCurrent ? 'bg-orange-500' : 'bg-stone-950'}`}></span>
            </span>

            <article className="spotlight rounded-[2rem] border border-stone-800 bg-gradient-to-b from-stone-900/60 to-stone-900/20 p-6 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{exp.role}</h3>
                        <p className="mt-2 text-orange-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="self-start shrink-0 font-mono text-xs text-stone-400 px-3 py-1.5 rounded-full border border-stone-800 bg-stone-950">
                        {exp.period}
                    </span>
                </div>

                <p className="mt-6 text-stone-400 leading-relaxed font-light text-lg">{exp.description}</p>

                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className={buttonClass("secondary", "mt-6")}
                >
                    {open ? "Hide highlights" : "Show highlights"}
                    <ChevronDown size={BUTTON_ICON} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>

                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                        >
                            <ul className="mt-5 grid md:grid-cols-2 gap-3">
                                {exp.highlights.map((point) => (
                                    <li key={point} className="flex gap-3 p-4 rounded-2xl bg-stone-950/60 border border-stone-800/60 text-sm text-stone-400 leading-relaxed">
                                        <span className="text-orange-500 mt-0.5" aria-hidden="true">▹</span>
                                        <span><Highlight text={point} /></span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {exp.tech.map((t) => (
                        <li key={t} className="px-3 py-1 bg-stone-950 border border-stone-800 text-stone-500 text-xs rounded-full">
                            {t}
                        </li>
                    ))}
                </ul>
            </article>
        </Reveal>
    );
};

const Experience = () => (
    <section id="experience" className="py-28 md:py-36 divider-top">
        <div className="max-w-5xl mx-auto px-6">
            <SectionHeading index="05" label="Career History" title={<>Professional <Accent>experience.</Accent></>} className="mb-16" />

            <div className="relative">
                <span className="absolute left-[7px] top-8 bottom-8 w-px bg-gradient-to-b from-orange-500/60 via-stone-800 to-stone-900" aria-hidden="true"></span>
                <ol className="space-y-8">
                    {EXPERIENCE.map((exp, index) => (
                        <ExperienceItem key={exp.id} exp={exp} isCurrent={index === 0} defaultOpen={index === 0} />
                    ))}
                </ol>
            </div>
        </div>
    </section>
);

export default Experience;
