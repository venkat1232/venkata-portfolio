import { ArrowUp, Mail, FileDown, MapPin } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO, SOCIAL_LINKS, RESUME, BOOKING, isVisible } from '../data';
import { LogoMark, Accent } from './ui';
import { BookingButton } from './Booking';
import { iconButtonClass } from '../buttons';

const linkClass = "inline-flex items-center gap-2 text-sm text-stone-400 hover:text-orange-400 transition-colors";

// A centered footer: brand and profiles, then page links and contact details, then the copyright line.
const Footer = () => (
    <footer className="relative z-10 overflow-hidden bg-stone-950">
        <div className="absolute inset-x-0 top-0 h-px glow-line" aria-hidden="true"></div>
        <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[900px] h-[380px] max-w-[150vw] rounded-full bg-orange-600/10 blur-[140px] pointer-events-none" aria-hidden="true"></div>

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-10">
            <div className="flex flex-col items-center text-center">
                <a href="#top" aria-label={`${PERSONAL_INFO.name}, back to top`} className="group flex flex-col items-center">
                    <LogoMark size="w-14 h-14" className="text-lg group-hover:scale-105 transition-transform" />
                    <span className="mt-5 text-3xl font-bold text-white tracking-tight">
                        Venkata <Accent gradient>Jarugula</Accent>
                    </span>
                    <span className="mt-2 text-sm text-stone-400">{PERSONAL_INFO.title}</span>
                </a>
                <p className="mt-6 max-w-xl text-stone-400 font-light leading-relaxed">
                    Orchestrating the digital workforce with RPA architecture, CoE leadership, and agentic automation on UiPath and Blue Prism.
                </p>
                <ul className="mt-8 flex justify-center gap-3" aria-label="Profiles">
                    {SOCIAL_LINKS.map((item) => (
                        <li key={item.label}>
                            <a
                                href={item.href}
                                {...(item.href.startsWith('http') && { target: "_blank", rel: "noopener noreferrer" })}
                                aria-label={item.label}
                                title={item.label}
                                className={iconButtonClass()}
                            >
                                <item.icon size={18} aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-14 pt-10 border-t border-stone-800/70 flex flex-col items-center gap-6">
                <nav aria-label="Footer">
                    <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                        {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item) => (
                            <li key={item.id}>
                                <a href={`#${item.id}`} className={linkClass}>{item.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3" aria-label="Contact details">
                    <li>
                        <a href={`mailto:${PERSONAL_INFO.email}`} className={linkClass}>
                            <Mail size={16} className="text-orange-500" aria-hidden="true" /> {PERSONAL_INFO.email}
                        </a>
                    </li>
                    {isVisible(BOOKING) && (
                        <li>
                            <BookingButton className={`${linkClass} [&>svg]:text-orange-500`} />
                        </li>
                    )}
                    {isVisible(RESUME) && (
                        <li>
                            <a href={RESUME.href} download={RESUME.fileName} className={linkClass}>
                                <FileDown size={16} className="text-orange-500" aria-hidden="true" /> {RESUME.label}
                            </a>
                        </li>
                    )}
                    <li className="inline-flex items-center gap-2 text-sm text-stone-500">
                        <MapPin size={16} className="text-orange-500" aria-hidden="true" /> {PERSONAL_INFO.location}
                    </li>
                </ul>
            </div>

            {/* Three columns with equal outer tracks keep the copyright line at the exact center of the page. */}
            <div className="mt-10 pt-8 border-t border-stone-800/70 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-6">
                <span className="hidden sm:block" aria-hidden="true"></span>
                <p className="text-center text-xs text-stone-500">
                    © {new Date().getFullYear()} Designed &amp; Built by {PERSONAL_INFO.name}.
                </p>
                <a href="#top" className="group justify-self-center sm:justify-self-end inline-flex items-center gap-3 text-sm text-stone-400 hover:text-white transition-colors">
                    Back to top
                    <span className="w-11 h-11 rounded-full bg-orange-600 group-hover:bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-600/25 group-hover:shadow-orange-500/40 group-hover:-translate-y-0.5 transition-all">
                        <ArrowUp size={16} aria-hidden="true" />
                    </span>
                </a>
            </div>
        </div>
    </footer>
);

export default Footer;
