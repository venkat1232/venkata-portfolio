import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data';
import { Reveal, SectionHeading, Accent } from './ui';

const Expertise = () => {
    const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
    const tabRefs = useRef([]);
    const active = SKILL_CATEGORIES.find((c) => c.id === activeId);

    const handleKeyDown = (e, index) => {
        const offsets = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        if (!(e.key in offsets)) return;
        e.preventDefault();
        const next = (index + offsets[e.key] + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length;
        setActiveId(SKILL_CATEGORIES[next].id);
        tabRefs.current[next]?.focus();
    };

    return (
        <section id="expertise" className="py-28 md:py-36 divider-top overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-900/50 via-stone-950 to-stone-950 pointer-events-none" aria-hidden="true"></div>

            <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="lg:col-span-5">
                    <SectionHeading index="04" label="Capabilities" title={<>A comprehensive <Accent>automation toolkit.</Accent></>}>
                        True architecture goes beyond recording macros. I design resilient systems that prioritize stability, compliance, and scalable exception handling using the latest frameworks.
                    </SectionHeading>

                    <Reveal delay={0.15} className="mt-10">
                        <div role="tablist" aria-label="Skill categories" aria-orientation="vertical" className="flex flex-col gap-2">
                            {SKILL_CATEGORIES.map((category, index) => {
                                const Icon = category.icon;
                                const selected = category.id === activeId;
                                return (
                                    <button
                                        key={category.id}
                                        ref={(el) => (tabRefs.current[index] = el)}
                                        type="button"
                                        role="tab"
                                        id={`tab-${category.id}`}
                                        aria-selected={selected}
                                        aria-controls="skills-panel"
                                        tabIndex={selected ? 0 : -1}
                                        onClick={() => setActiveId(category.id)}
                                        onKeyDown={(e) => handleKeyDown(e, index)}
                                        className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all ${
                                            selected
                                                ? 'border-orange-500/30 bg-stone-900/70'
                                                : 'border-transparent hover:bg-stone-900/40'
                                        }`}
                                    >
                                        <span className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${selected ? 'bg-orange-500 text-white' : 'bg-stone-800 text-orange-500'}`}>
                                            <Icon size={20} aria-hidden="true" />
                                        </span>
                                        <span className="flex-1">
                                            <span className={`block font-bold ${selected ? 'text-white' : 'text-stone-300'}`}>{category.title}</span>
                                            <span className="block text-xs text-stone-500 mt-0.5">{category.skills.length} core skills</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={0.1} className="lg:col-span-7">
                    <div
                        id="skills-panel"
                        role="tabpanel"
                        aria-labelledby={`tab-${active.id}`}
                        className="spotlight h-full rounded-[2rem] border border-stone-800 bg-gradient-to-br from-stone-900/80 via-stone-900/40 to-stone-950 p-8 md:p-12 overflow-hidden"
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.25 }}
                            >
                                <h3 className="text-2xl md:text-3xl font-bold text-white">{active.title}</h3>
                                <p className="mt-3 text-stone-400 font-light">{active.summary}</p>
                                <ul className="mt-10 divide-y divide-stone-800 border-y border-stone-800">
                                    {active.skills.map((skill, i) => (
                                        <li key={skill} className="flex items-center justify-between py-5 group">
                                            <span className="flex items-center gap-5">
                                                <span className="font-mono text-xs text-stone-600">0{i + 1}</span>
                                                <span className="text-lg md:text-xl text-stone-200 font-medium group-hover:text-orange-400 transition-colors">{skill}</span>
                                            </span>
                                            <span className="h-px w-8 bg-stone-800 group-hover:w-16 group-hover:bg-orange-500 transition-all duration-300" aria-hidden="true"></span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Expertise;
