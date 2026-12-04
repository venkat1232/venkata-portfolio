import { useState } from 'react';
import { ArrowUpRight, BookOpen, Quote } from 'lucide-react';
import { NOTES, visible } from '../data';
import { Reveal, SectionHeading, Accent, Modal } from './ui';
import { buttonClass, BUTTON_ICON } from '../buttons';

const countWords = (text) => text.split(/\s+/).filter(Boolean).length;

const readingMinutes = (note) => {
    const text = [
        note.excerpt,
        ...note.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.points ?? [])]),
        note.takeaway
    ].join(' ');
    return Math.max(1, Math.round(countWords(text) / 220));
};

const PlatformTag = ({ children }) => (
    <span className="px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-wider rounded-full border border-orange-500/20">
        {children}
    </span>
);

const NoteDialog = ({ note, onClose }) => {
    const titleId = `note-title-${note.id}`;

    return (
        <Modal labelledBy={titleId} closeLabel="Close note" onClose={onClose} className="max-w-3xl">
            <article className="px-6 sm:px-12 pt-12 pb-12">
                <div className="flex items-center gap-3 font-mono text-xs text-stone-500">
                    <PlatformTag>{note.platform}</PlatformTag>
                    <span>{readingMinutes(note)} min read</span>
                </div>
                <h2 id={titleId} className="mt-6 text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight pr-8">
                    {note.title}
                </h2>
                <p className="mt-5 font-serif italic text-xl md:text-2xl text-stone-300 leading-snug">{note.excerpt}</p>

                <div className="mt-10 space-y-10">
                    {note.sections.map((section, i) => (
                        <section key={section.heading}>
                            <h3 className="flex items-baseline gap-3 text-xl font-bold text-white">
                                <span className="font-mono text-xs text-orange-500">0{i + 1}</span>
                                {section.heading}
                            </h3>
                            {section.paragraphs?.map((paragraph) => (
                                <p key={paragraph.slice(0, 40)} className="mt-4 text-stone-400 leading-relaxed">
                                    {paragraph}
                                </p>
                            ))}
                            {section.points && (
                                <ul className="mt-4 space-y-3">
                                    {section.points.map((point) => {
                                        const [label, ...rest] = point.split(': ');
                                        return (
                                            <li key={point} className="flex gap-3 text-stone-400 leading-relaxed">
                                                <span className="text-orange-500 mt-0.5" aria-hidden="true">▹</span>
                                                <span>
                                                    {rest.length ? <><strong className="font-semibold text-stone-200">{label}:</strong> {rest.join(': ')}</> : point}
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </section>
                    ))}
                </div>

                <blockquote className="relative mt-12 p-6 md:p-8 rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-600/10 via-stone-900/40 to-rose-600/5">
                    <Quote size={22} className="text-orange-500" aria-hidden="true" />
                    <p className="mt-3 font-serif italic text-2xl text-stone-100 leading-snug">{note.takeaway}</p>
                </blockquote>

                <footer className="mt-12 pt-8 border-t border-stone-800">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-4">Official documentation</h3>
                    <ul className="grid sm:grid-cols-2 gap-2">
                        {note.references.map((ref) => (
                            <li key={ref.href}>
                                <a
                                    href={ref.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-stone-800 bg-stone-900/40 text-sm text-stone-300 hover:border-orange-500/40 hover:text-orange-300 transition-colors"
                                >
                                    {ref.label}
                                    <ArrowUpRight size={16} className="shrink-0 text-stone-600 group-hover:text-orange-400 group-hover:rotate-45 transition-all" aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </footer>
            </article>
        </Modal>
    );
};

const Insights = () => {
    const [openNote, setOpenNote] = useState(null);
    const notes = visible(NOTES);
    if (!notes.length) return null;

    return (
        <section id="insights" className="py-28 md:py-36 divider-top">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeading label="Insights" title={<>Notes on building automation <Accent>that lasts.</Accent></>} className="mb-16">
                    Field notes from 11+ years on UiPath, Blue Prism, and Power Automate, with links to the official documentation behind them.
                </SectionHeading>

                <ul className="grid md:grid-cols-3 gap-6">
                    {notes.map((note, i) => (
                        <Reveal as="li" key={note.id} delay={i * 0.08}>
                            <article className="spotlight group h-full flex flex-col p-8 rounded-[2rem] border border-stone-800 bg-gradient-to-b from-stone-900/70 to-stone-900/20">
                                <div className="flex items-center justify-between gap-3">
                                    <PlatformTag>{note.platform}</PlatformTag>
                                    <span className="font-mono text-xs text-stone-500">{readingMinutes(note)} min read</span>
                                </div>
                                <h3 className="mt-8 text-xl font-bold text-white leading-snug group-hover:text-orange-400 transition-colors">
                                    {note.title}
                                </h3>
                                <p className="mt-3 flex-1 text-stone-400 font-light leading-relaxed">{note.excerpt}</p>
                                <button
                                    type="button"
                                    onClick={() => setOpenNote(note)}
                                    aria-label={`Read the note: ${note.title}`}
                                    className={buttonClass("secondary", "mt-8 self-start group-hover:border-orange-500/50 group-hover:text-orange-400 after:absolute after:inset-0 after:content-['']")}
                                >
                                    <BookOpen size={BUTTON_ICON} aria-hidden="true" />
                                    Read note
                                    <ArrowUpRight size={BUTTON_ICON} className="group-hover:rotate-45 transition-transform duration-300" aria-hidden="true" />
                                </button>
                            </article>
                        </Reveal>
                    ))}
                </ul>
            </div>

            {openNote && <NoteDialog note={openNote} onClose={() => setOpenNote(null)} />}
        </section>
    );
};

export default Insights;
