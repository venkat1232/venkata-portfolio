import { motion } from 'framer-motion';
import { Award, ArrowUpRight, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, STATS, INDUSTRIES, LIFECYCLE, CERTIFICATIONS, EDUCATION, visible, placeholderRing } from '../data';
import { Reveal, SectionHeading, PlaceholderBadge, Accent, CountUp } from './ui';

const Certifications = () => {
    const certifications = visible(CERTIFICATIONS);
    if (!certifications.length) return null;

    return (
        <div className="mt-24">
            <Reveal>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-8">Certifications</h3>
            </Reveal>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {certifications.map((cert, i) => {
                    const Tag = cert.href ? 'a' : 'div';
                    const linkProps = cert.href ? { href: cert.href, target: "_blank", rel: "noopener noreferrer" } : {};
                    return (
                        <Reveal as="li" key={`${cert.issuer}-${i}`} delay={i * 0.06} className={placeholderRing(cert)}>
                            <Tag
                                {...linkProps}
                                className="spotlight group h-full flex flex-col p-6 rounded-3xl border border-stone-800 bg-gradient-to-b from-stone-900/60 to-stone-900/20"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <span className="w-10 h-10 rounded-xl bg-stone-800 text-orange-500 flex items-center justify-center group-hover:bg-gradient-to-tr group-hover:from-orange-600 group-hover:to-rose-600 group-hover:text-white transition-colors">
                                        <Award size={20} aria-hidden="true" />
                                    </span>
                                    {cert.href && <ArrowUpRight size={18} className="text-stone-600 group-hover:text-orange-400 transition-colors" aria-hidden="true" />}
                                </div>
                                <p className="mt-6 font-bold text-white leading-snug">{cert.name}</p>
                                <p className="mt-1 text-sm text-stone-500">{cert.issuer} · {cert.year}</p>
                                <PlaceholderBadge item={cert} className="mt-4 self-start" />
                            </Tag>
                        </Reveal>
                    );
                })}
            </ul>
        </div>
    );
};

const Education = () => (
    <div className="mt-24">
        <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-8">Education</h3>
        </Reveal>
        <ul className="grid sm:grid-cols-2 gap-4">
            {EDUCATION.map((item, i) => (
                <Reveal as="li" key={item.degree} delay={i * 0.06}>
                    <div className="spotlight group h-full flex items-center gap-5 p-6 rounded-3xl border border-stone-800 bg-gradient-to-b from-stone-900/60 to-stone-900/20">
                        <span className="w-12 h-12 shrink-0 rounded-2xl bg-stone-800 text-orange-500 flex items-center justify-center group-hover:bg-gradient-to-tr group-hover:from-orange-600 group-hover:to-rose-600 group-hover:text-white transition-colors">
                            <GraduationCap size={22} aria-hidden="true" />
                        </span>
                        <div>
                            <p className="font-bold text-white leading-snug">{item.degree}</p>
                            <p className="mt-1 text-sm text-stone-500">{item.school}</p>
                        </div>
                    </div>
                </Reveal>
            ))}
        </ul>
    </div>
);

const About = () => (
    <section id="about" className="py-28 md:py-36 relative">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="lg:col-span-7">
                    <SectionHeading index="01" label="About" title={<>I don't just build bots. I architect <Accent>enterprise ecosystems.</Accent></>} />
                    <Reveal delay={0.1}>
                        <p className="mt-8 text-lg text-stone-400 leading-relaxed font-light max-w-2xl">
                            {PERSONAL_INFO.about}
                        </p>
                    </Reveal>
                    <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-2">
                        {INDUSTRIES.map((industry) => (
                            <span key={industry} className="px-4 py-2 rounded-full border border-stone-800 bg-stone-900/40 text-sm text-stone-300 hover:border-orange-500/40 hover:text-orange-300 transition-colors">
                                {industry}
                            </span>
                        ))}
                    </Reveal>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-4 content-start">
                    {STATS.map((stat, i) => (
                        <Reveal
                            key={stat.label}
                            delay={i * 0.08}
                            className={`spotlight p-6 md:p-8 rounded-3xl border ${
                                i === 0
                                    ? 'border-orange-500/20 bg-gradient-to-br from-orange-600/20 via-rose-600/5 to-transparent'
                                    : 'border-stone-800 bg-gradient-to-b from-stone-900/60 to-stone-900/20'
                            }`}
                        >
                            <div className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 tabular-nums"><CountUp value={stat.value} /></div>
                            <div className="text-xs text-stone-500 uppercase tracking-widest">{stat.label}</div>
                        </Reveal>
                    ))}
                </div>
            </div>

            <Education />
            <Certifications />

            <div className="mt-24">
                <Reveal>
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-8">The automation lifecycle I own</h3>
                </Reveal>
                {/* The connector is triggered by its container: at scaleX(0) it has no area to observe itself. */}
                <motion.div className="relative" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                    <motion.div
                        className="hidden lg:block absolute top-7 left-7 right-0 h-px origin-left bg-gradient-to-r from-orange-500/70 via-rose-500/40 to-transparent"
                        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
                        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                        aria-hidden="true"
                    />
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                        {LIFECYCLE.map((phase, i) => (
                            <Reveal as="li" key={phase.step} delay={0.15 + i * 0.12} className="relative group">
                                <span className="relative z-10 w-14 h-14 rounded-2xl border border-stone-800 bg-stone-950 flex items-center justify-center font-serif italic text-3xl text-orange-400 shadow-[0_0_0_6px_#0c0a09] group-hover:border-orange-500/50 group-hover:bg-stone-900 transition-colors">
                                    {i + 1}
                                </span>
                                <h4 className="mt-6 text-xl font-bold text-white group-hover:text-orange-400 transition-colors">{phase.step}</h4>
                                <p className="mt-3 text-sm text-stone-400 leading-relaxed max-w-xs">{phase.detail}</p>
                            </Reveal>
                        ))}
                    </ol>
                </motion.div>
            </div>
        </div>
    </section>
);

export default About;
