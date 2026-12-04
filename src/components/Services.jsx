import { Check, ArrowRight } from 'lucide-react';
import { SERVICES, BOOKING, isVisible } from '../data';
import { Reveal, SectionHeading, PlaceholderBadge, Accent } from './ui';
import { BookingButton } from './Booking';
import { buttonClass, BUTTON_ICON } from '../buttons';

const Services = () => {
    const showBooking = isVisible(BOOKING);

    return (
        <section id="services" className="py-28 md:py-36 divider-top">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeading index="02" label="Services" title={<>Ways we can work <Accent>together.</Accent></>} className="mb-16">
                    Focused engagements for teams starting, scaling, or rescuing an automation program.
                </SectionHeading>

                <div className="grid md:grid-cols-2 gap-6">
                    {SERVICES.map((service, i) => {
                        const Icon = service.icon;
                        return (
                            <Reveal
                                as="article"
                                key={service.id}
                                delay={(i % 2) * 0.08}
                                className="spotlight group p-8 md:p-10 rounded-[2rem] border border-stone-800 bg-gradient-to-b from-stone-900/70 to-stone-900/20 overflow-hidden"
                            >
                                <div className="relative">
                                    <div className="flex items-start justify-between gap-4">
                                        <span className="w-12 h-12 rounded-2xl bg-stone-800 text-orange-500 flex items-center justify-center shadow-inner shadow-white/5 group-hover:bg-gradient-to-tr group-hover:from-orange-600 group-hover:to-rose-600 group-hover:text-white transition-colors">
                                            <Icon size={22} aria-hidden="true" />
                                        </span>
                                        <span className="font-serif italic text-5xl leading-none text-stone-800 group-hover:text-orange-500/40 transition-colors" aria-hidden="true">0{i + 1}</span>
                                    </div>
                                    <h3 className="mt-8 text-2xl font-bold text-white tracking-tight">{service.title}</h3>
                                    <p className="mt-3 text-stone-400 leading-relaxed font-light">{service.description}</p>
                                    <ul className="mt-6 space-y-2.5">
                                        {service.deliverables.map((item) => (
                                            <li key={item} className="flex items-center gap-3 text-sm text-stone-300">
                                                <Check size={16} className="text-orange-500 shrink-0" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                <Reveal className="relative mt-6 p-8 md:p-10 rounded-[2rem] border border-stone-800 bg-gradient-to-r from-orange-600/10 via-stone-900/40 to-rose-600/10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div className="absolute inset-x-12 -top-px h-px glow-line" aria-hidden="true"></div>
                    <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white">Not sure which <Accent>fits?</Accent></h3>
                        <p className="mt-2 text-stone-400 font-light">Tell me where your automation program is today and I'll suggest a starting point.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        {showBooking && (
                            <span className="inline-flex flex-col items-start gap-2">
                                <BookingButton iconSize={BUTTON_ICON} className={buttonClass("primary")} />
                                <PlaceholderBadge item={BOOKING} />
                            </span>
                        )}
                        <a
                            href="#contact"
                            className={buttonClass("secondary", "group self-start")}
                        >
                            Send a message
                            <ArrowRight size={BUTTON_ICON} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Services;
