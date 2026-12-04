import { Quote, Linkedin } from 'lucide-react';
import { TESTIMONIALS, visible, placeholderRing } from '../data';
import { Reveal, SectionHeading, PlaceholderBadge, Accent } from './ui';

// First and last initials, e.g. "Suresh C. Ravi" → "SR".
const initials = (name) => {
    const parts = name.split(' ').filter(Boolean);
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
};

const paragraphs = (quote) => (Array.isArray(quote) ? quote : [quote]);

const Testimonials = () => {
    const testimonials = visible(TESTIMONIALS);
    if (!testimonials.length) return null;

    return (
        <section id="testimonials" className="py-28 md:py-36 divider-top section-band">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeading label="Recommendations" title={<>What colleagues and managers <Accent>say.</Accent></>} className="mb-16">
                    Recommendations received on LinkedIn from people I've worked with.
                </SectionHeading>

                {/* The first (longest) recommendation runs the full height on the left; the others stack beside it. */}
                <ul className="grid gap-6 lg:grid-cols-2">
                    {testimonials.map((t, i) => {
                        const featured = i === 0 && testimonials.length > 1;
                        return (
                            <Reveal
                                as="li"
                                key={t.name}
                                delay={i * 0.08}
                                className={`${featured ? 'lg:row-span-2' : ''} ${placeholderRing(t)}`}
                            >
                                <figure className="spotlight h-full flex flex-col p-8 md:p-10 rounded-[2rem] border border-stone-800 bg-gradient-to-b from-stone-900/60 to-stone-950/60">
                                    <Quote size={featured ? 36 : 28} className="text-orange-500" aria-hidden="true" />
                                    <blockquote className={`mt-6 flex-1 space-y-4 font-serif italic text-stone-200 leading-snug ${featured ? 'text-2xl md:text-[1.7rem]' : 'text-xl md:text-2xl'}`}>
                                        {paragraphs(t.quote).map((text, p, all) => (
                                            <p key={p}>
                                                {p === 0 && '“'}
                                                {text}
                                                {p === all.length - 1 && '”'}
                                            </p>
                                        ))}
                                    </blockquote>
                                    <figcaption className="mt-8 pt-6 border-t border-stone-800 flex items-center gap-4">
                                        <span className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-600 to-rose-600 flex items-center justify-center text-sm font-bold text-white shrink-0" aria-hidden="true">
                                            {initials(t.name)}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block font-bold text-white">{t.name}</span>
                                            <span className="block text-sm text-stone-400">{t.role}</span>
                                            {(t.relationship || t.date) && (
                                                <span className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
                                                    <Linkedin size={12} className="text-orange-500" aria-hidden="true" />
                                                    {[t.relationship, t.date].filter(Boolean).join(' · ')}
                                                </span>
                                            )}
                                        </span>
                                    </figcaption>
                                    <PlaceholderBadge item={t} className="mt-4 self-start" />
                                </figure>
                            </Reveal>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default Testimonials;
