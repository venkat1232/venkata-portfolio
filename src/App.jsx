import { useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { PERSONAL_INFO, SOCIAL_LINKS, EDUCATION } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Insights from './components/Insights';
import Contact from './components/Contact';
import Footer from './components/Footer';

const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": PERSONAL_INFO.fullName,
    "alternateName": PERSONAL_INFO.name,
    "jobTitle": PERSONAL_INFO.title,
    "url": PERSONAL_INFO.url,
    "email": PERSONAL_INFO.email,
    "sameAs": SOCIAL_LINKS.filter((l) => l.href.startsWith('http')).map((l) => l.href),
    "knowsAbout": ["Robotic Process Automation", "UiPath", "Blue Prism", "Agentic Automation", "UiPath IXP", "Document Understanding", "Blue Prism to UiPath Migration", "Automation Center of Excellence", "C#", "VB.Net", "Java"],
    "alumniOf": EDUCATION.map((e) => ({ "@type": "CollegeOrUniversity", "name": e.school })),
    "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kansas City",
        "addressRegion": "MO"
    }
};

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
    return (
        <motion.div
            style={{ scaleX }}
            className="fixed top-0 inset-x-0 h-[2px] origin-left bg-gradient-to-r from-orange-500 to-rose-500 z-[60]"
            aria-hidden="true"
        />
    );
};

// The page renders after the browser's own jump to #anchor, so links like /#services need a manual scroll.
const useScrollToHashOnLoad = () => {
    useEffect(() => {
        const id = decodeURIComponent(window.location.hash.slice(1));
        if (id) document.getElementById(id)?.scrollIntoView();
    }, []);
};

const App = () => {
    useScrollToHashOnLoad();

    return (
        <MotionConfig reducedMotion="user">
            <div className="bg-stone-950 text-stone-200 min-h-screen font-sans selection:bg-orange-500/30 selection:text-orange-200 overflow-x-hidden">
                <meta name="keywords" content={PERSONAL_INFO.keywords} />
                <script type="application/ld+json">{JSON.stringify(schemaData)}</script>

                <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:bg-stone-100 focus:text-stone-950 focus:rounded-full focus:font-semibold">
                    Skip to content
                </a>

                <ScrollProgress />
                <Navbar />
                <main id="main">
                    <Hero />
                    <About />
                    <Services />
                    <Projects />
                    <Expertise />
                    <Experience />
                    <Testimonials />
                    <Insights />
                    <Contact />
                </main>
                <Footer />
            </div>
        </MotionConfig>
    );
};

export default App;
