import { useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowDown } from 'lucide-react';
import { PROJECTS, visible, placeholderRing } from '../data';
import { Reveal, SectionHeading, PlaceholderBadge, Accent, Modal } from './ui';
import { buttonClass, BUTTON_ICON } from '../buttons';

// Card artwork: the project's own solution flow drawn over the brand glow, in place of stock photos.
const ProjectVisual = ({ project, showFlow = true }) => (
    <div className="absolute inset-0 overflow-hidden bg-stone-950" aria-hidden="true">
        <div className="absolute -top-1/3 -right-1/4 w-2/3 h-[130%] rounded-full bg-orange-600/20 blur-[80px] transition-colors duration-700 group-hover:bg-orange-600/30"></div>
        <div className="absolute -bottom-1/2 -left-1/4 w-2/3 h-full rounded-full bg-rose-700/20 blur-[80px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"></div>
        {showFlow && (
            <ol className="relative h-full flex flex-wrap items-center justify-center content-center gap-x-2 gap-y-3 px-8 py-12">
                {project.caseStudy.flow.map((stage, i, flow) => {
                    const last = i === flow.length - 1;
                    return (
                        <li key={stage} className="flex items-center gap-2">
                            <span
                                style={{ transitionDelay: `${i * 60}ms` }}
                                className={`px-3 py-2 rounded-lg border font-mono text-[11px] whitespace-nowrap backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1 ${
                                    last
                                        ? 'border-orange-500/50 bg-orange-500/15 text-orange-300 shadow-[0_0_24px_rgba(249,115,22,0.25)]'
                                        : 'border-white/10 bg-stone-900/70 text-stone-300'
                                }`}
                            >
                                {stage}
                            </span>
                            {!last && <ArrowRight size={12} className="text-stone-600 shrink-0" />}
                        </li>
                    );
                })}
            </ol>
        )}
    </div>
);

const FlowDiagram = ({ flow }) => (
    <ol className="flex flex-col md:flex-row md:items-stretch gap-2" aria-label="Solution flow">
        {flow.map((stage, i) => {
            const last = i === flow.length - 1;
            return (
                <li key={stage} className="flex flex-col md:flex-row items-center gap-2 md:flex-1 min-w-0">
                    <span
                        className={`w-full md:h-full flex items-center justify-center text-center px-3 py-3 rounded-xl border text-sm leading-snug ${
                            last
                                ? 'border-orange-500/40 bg-orange-500/10 text-orange-300 font-semibold'
                                : 'border-stone-800 bg-stone-900/60 text-stone-300'
                        }`}
                    >
                        {stage}
                    </span>
                    {!last && (
                        <>
                            <ArrowDown size={16} className="md:hidden text-stone-600 shrink-0" aria-hidden="true" />
                            <ArrowRight size={16} className="hidden md:block text-stone-600 shrink-0" aria-hidden="true" />
                        </>
                    )}
                </li>
            );
        })}
    </ol>
);

const CaseStudyDialog = ({ project, onClose }) => {
    const { caseStudy } = project;
    const titleId = `case-study-title-${project.id}`;

    return (
        <Modal labelledBy={titleId} closeLabel="Close case study" onClose={onClose}>
            <div className="relative h-32 sm:h-40 overflow-hidden rounded-t-[2rem]">
                <ProjectVisual project={project} showFlow={false} />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent"></div>
            </div>

            <div className="px-6 sm:px-10 pb-10 -mt-12 relative">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-wider rounded-full border border-orange-500/20">
                        {project.category}
                    </span>
                    <PlaceholderBadge item={project} />
                </div>
                <h2 id={titleId} className="mt-4 text-3xl md:text-4xl font-bold text-white tracking-tight">{project.title}</h2>
                {project.context && <p className="mt-2 text-sm text-stone-500">{project.context}</p>}

                <div className="mt-8 grid md:grid-cols-[1fr_auto] gap-6 md:gap-10 items-start">
                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-3">The challenge</h3>
                        <p className="text-lg text-stone-300 font-light leading-relaxed">{caseStudy.challenge}</p>
                    </div>
                    <div className="md:text-right md:pl-10 md:border-l border-stone-800">
                        <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
                            {project.metric.value}
                        </div>
                        <div className="text-xs text-stone-500 uppercase tracking-widest mt-1">{project.metric.label}</div>
                    </div>
                </div>

                <div className="mt-10">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-4">Architecture</h3>
                    <FlowDiagram flow={caseStudy.flow} />
                </div>

                <div className="mt-10 grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-4">Approach</h3>
                        <ol className="space-y-3">
                            {caseStudy.approach.map((step, i) => (
                                <li key={step} className="flex gap-3 text-stone-400 leading-relaxed">
                                    <span className="font-mono text-xs text-orange-500 mt-1">0{i + 1}</span>
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500 mb-4">Outcome</h3>
                        <p className="p-5 rounded-2xl border border-stone-800 bg-stone-900/50 text-stone-200 leading-relaxed">
                            {caseStudy.outcome}
                        </p>
                        <a
                            href="#contact"
                            data-modal-close
                            className={buttonClass("primary", "group mt-6")}
                        >
                            Discuss a similar project
                            <ArrowRight size={BUTTON_ICON} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

const ProjectCard = ({ project, index, featured, onOpen }) => (
    <Reveal
        as="article"
        delay={featured ? 0 : (index % 2) * 0.08}
        className={`spotlight group rounded-[2rem] border border-stone-800 bg-gradient-to-b from-stone-900/70 to-stone-900/30 overflow-hidden ${placeholderRing(project)} ${
            featured ? 'lg:col-span-2 lg:grid lg:grid-cols-5' : ''
        }`}
    >
        <div className={`relative overflow-hidden bg-stone-900 ${featured ? 'aspect-video lg:aspect-auto lg:col-span-3' : 'aspect-video'}`}>
            <ProjectVisual project={project} />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-stone-950/80 to-transparent pointer-events-none"></div>
            <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="font-mono text-xs text-stone-300 bg-stone-950/70 backdrop-blur px-3 py-1.5 rounded-full border border-stone-800">
                    0{index + 1}
                </span>
                <PlaceholderBadge item={project} />
            </div>
        </div>

        <div className={`p-8 md:p-10 flex flex-col ${featured ? 'lg:col-span-2 lg:justify-center' : ''}`}>
            <span className="self-start px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-wider rounded-full border border-orange-500/20">
                {project.category}
            </span>
            <h3 className={`mt-5 font-bold text-white tracking-tight ${featured ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'}`}>
                {project.title}
            </h3>
            {project.context && <p className="mt-2 text-sm text-stone-500">{project.context}</p>}
            <p className="mt-4 text-stone-400 leading-relaxed font-light">{project.description}</p>

            <div className="mt-8 pt-6 border-t border-stone-800 flex items-end justify-between gap-4">
                <div>
                    <div className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
                        {project.metric.value}
                    </div>
                    <div className="text-xs text-stone-500 uppercase tracking-widest mt-1">{project.metric.label}</div>
                </div>
                <button
                    type="button"
                    onClick={() => onOpen(project)}
                    aria-label={`Read the ${project.title} case study`}
                    className={buttonClass("secondary", "shrink-0 group-hover:border-orange-500/50 group-hover:text-orange-400 after:absolute after:inset-0 after:content-['']")}
                >
                    Case study
                    <ArrowUpRight size={BUTTON_ICON} className="group-hover:rotate-45 transition-transform duration-300" aria-hidden="true" />
                </button>
            </div>
        </div>
    </Reveal>
);

const Projects = () => {
    const [openProject, setOpenProject] = useState(null);
    const projects = visible(PROJECTS);
    // After the first (featured) card the rest pair up; an odd one out is featured too.
    const lastIsFeatured = (projects.length - 1) % 2 === 1;

    return (
        <section id="projects" className="py-28 md:py-36 divider-top section-band">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
                    <SectionHeading index="03" label="Selected Automations" title={<>Enterprise-scale bots delivering <Accent>measurable ROI.</Accent></>} />
                    <Reveal delay={0.1} className="text-stone-500 text-sm max-w-xs md:text-right">
                        Recent programs across banking, insurance, healthcare, and retail clients. Open a card for the full case study.
                    </Reveal>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            featured={index === 0 || (lastIsFeatured && index === projects.length - 1)}
                            onOpen={setOpenProject}
                        />
                    ))}
                </div>
            </div>

            {openProject && <CaseStudyDialog project={openProject} onClose={() => setOpenProject(null)} />}
        </section>
    );
};

export default Projects;
