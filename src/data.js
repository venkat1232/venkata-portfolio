import { Github, Linkedin, Mail, Bot, Layers, Database, BrainCircuit, Building2, Server, ArrowLeftRight, Sparkles, GitBranch } from 'lucide-react';

// ---------------------------------------------------------------------------
// HOW PLACEHOLDERS WORK
// Any entry marked `placeholder: true` is shown on the local dev server
// (`npm run dev`) with a dashed "Placeholder" badge, and is left out of the
// production build (`npm run build`). Replace the content with your real
// details and delete `placeholder: true` to publish it. A section whose
// entries are all placeholders is hidden on the live site.
//
// All other content below is taken from the resume
// (Venkata_Krishna_Jarugula_Resume.docx). Keep the two in sync.
// ---------------------------------------------------------------------------

export const isVisible = (item) => Boolean(item) && (!item.placeholder || import.meta.env.DEV);
export const visible = (items) => items.filter(isVisible);
export const placeholderRing = (item) => (item?.placeholder ? "outline-dashed outline-1 outline-offset-4 outline-orange-500/40" : "");

export const PERSONAL_INFO = {
    name: "Venkata Jarugula",
    fullName: "Venkata Krishna Jarugula",
    title: "RPA Solution Architect & CoE Lead",
    tagline: "Orchestrating the digital workforce. 14+ years in IT and 11+ years in RPA.",
    about: "I lead an RPA Center of Excellence across UiPath and Blue Prism, setting the standards, chairing architecture reviews, and running production support for 100+ automations. I've migrated 150+ Blue Prism processes to UiPath across three programs, and today I design agentic automation with UiPath IXP, Agent Builder, and Maestro. My clients span banking, insurance, healthcare, and retail.",
    email: "hire@vkjarugula.com",
    location: "Kansas City, MO",
    url: "https://vkjarugula.com",
    keywords: "RPA Solution Architect, CoE Lead, UiPath, Blue Prism, Blue Prism to UiPath Migration, Agentic Automation, UiPath IXP, Agent Builder, Maestro, Document Understanding, Communications Mining, Automation Hub, GitHub Actions, UiPath CLI, Orchestrator, Automation Anywhere, Power Automate"
};

// public/resume.pdf is generated from Venkata_Krishna_Jarugula_Resume.docx. Replace the file when the resume changes.
// Note: the public copy includes the phone number and personal email from the resume header.
export const RESUME = { href: "/resume.pdf", fileName: "Venkata_Krishna_Jarugula_Resume.pdf", label: "Download resume" };

// Cal.com event link. Powers the "Book a call" popup buttons and the contact panel's calendar tab.
export const BOOKING = {
    url: "https://cal.com/venkatajarugula/30min",
    label: "Book a 30-min call",
    title: "30-minute intro call",
    details: ["30 minutes", "Video call on Cal Video", "Shown in your time zone", "Calendar invite sent when you book"]
};

export const SOCIAL_LINKS = [
    { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/venkatakrishnajarugula" },
    { label: "GitHub", icon: Github, href: "https://github.com/venkat1232" },
    { label: "Email", icon: Mail, href: `mailto:${PERSONAL_INFO.email}` }
];

export const NAV_ITEMS = [
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Work" },
    { id: "expertise", label: "Stack" },
    { id: "experience", label: "Experience" },
    { id: "insights", label: "Insights" }
];

export const STATS = [
    { value: "14+", label: "Years in IT" },
    { value: "11+", label: "Years in RPA" },
    { value: "150+", label: "Processes migrated to UiPath" },
    { value: "200+", label: "Bots on platforms I've run" }
];

export const INDUSTRIES = ["Banking", "Insurance", "Healthcare", "Retail"];

export const EDUCATION = [
    { degree: "Master's in Computer Science", school: "University of Central Missouri" },
    { degree: "Bachelor's in Information Technology", school: "JNTU, India" }
];

export const PLATFORMS = ["UiPath", "Blue Prism", "UiPath IXP", "Agent Builder", "Maestro", "Document Understanding", "Communications Mining", "AI Center", "Autopilot", "Automation Hub", "Automation Anywhere", "Power Automate"];

export const LIFECYCLE = [
    { step: "Discover", detail: "Process discovery workshops, Task Capture, and Automation Hub assessments with ROI and payback modeling." },
    { step: "Design", detail: "PDDs, FRDs, and SDDs with sign-off authority, reviewed at a weekly architecture review board." },
    { step: "Build", detail: "REFramework, reusable libraries, and custom C# activities, shipped through GitHub Actions and UiPath CLI." },
    { step: "Run & Govern", detail: "L1–L3 production support, change management and CAB releases, DR drills, and capacity planning." }
];

// No certifications are listed on the resume. Add real ones here, or delete these entries.
export const CERTIFICATIONS = [
    { name: "Certification name", issuer: "UiPath", year: "20XX", href: null, placeholder: true },
    { name: "Certification name", issuer: "Blue Prism (SS&C)", year: "20XX", href: null, placeholder: true },
    { name: "Certification name", issuer: "Automation Anywhere", year: "20XX", href: null, placeholder: true },
    { name: "Certification name", issuer: "Microsoft", year: "20XX", href: null, placeholder: true }
];

export const SERVICES = [
    {
        id: "coe",
        icon: Building2,
        title: "CoE Setup & Governance",
        description: "Stand up or mature an automation Center of Excellence with the standards, reviews, and support model it needs to scale safely.",
        deliverables: ["Design & development standards", "Architecture review board & code reviews", "L1–L3 production support model"]
    },
    {
        id: "platform",
        icon: Server,
        title: "Platform Architecture & Operations",
        description: "Design and run high-availability UiPath and Blue Prism platforms on-premise, on Azure, or on AWS.",
        deliverables: ["HA Orchestrator & Automation Cloud", "Upgrades, DR & capacity planning", "GitHub CI/CD with UiPath CLI"]
    },
    {
        id: "migration",
        icon: ArrowLeftRight,
        title: "Blue Prism → UiPath Migration",
        description: "Move a Blue Prism estate to UiPath with a repeatable migration factory that keeps production running.",
        deliverables: ["Conversion assessment", "Accelerators & reusable libraries", "License retirement plan"]
    },
    {
        id: "agentic",
        icon: Sparkles,
        title: "Agentic Automation & Document AI",
        description: "Bring AI into your automations with UiPath IXP, Agent Builder, and Maestro, keeping people in the loop through Action Center.",
        deliverables: ["Use-case & ROI assessment", "IXP & Document Understanding models", "Agentic workflow design"]
    }
];

export const EXPERIENCE = [
    {
        id: "msr",
        role: "Technical Solution Architect · Production Coordinator · CoE Lead",
        company: "MSR Technologies",
        period: "Dec 2025 — Present",
        description: "Leading the RPA Center of Excellence across UiPath and Blue Prism: standards, architecture, platform operations, and production support for 100+ automations processing about 1.2M transactions a month.",
        highlights: [
            "CoE Standards: Wrote 15+ policies covering design, development, naming, exception handling, logging, SDLC, and change management. Every delivery team now follows them, and production defects fell by 40%.",
            "Production Support: Coordinate about 150 L1/L2/L3 tickets a month across both platforms at 99.4% SLA adherence, with P1s resolved in under 2 hours.",
            "Agentic & Document AI: Architected UiPath IXP solutions processing 30K+ documents a month at 94% straight-through processing, and designed Agent Builder and Maestro workflows that cut manual handoffs by 55%.",
            "CI/CD: Made GitHub the CoE's single source control with a branching strategy, PR templates, and mandatory review. GitHub Actions pipelines with UiPath CLI took releases from 5 days to same-day.",
            "Migration Factory: Migrated 45 Blue Prism processes to UiPath in 9 months, with reusable libraries that cut rebuild effort by about 35%.",
            "Pipeline & Licensing: Approved 52 of 90+ Automation Hub candidates (under 8-month average payback, about $3.4M a year) and raised license utilization from 62% to 88%."
        ],
        tech: ["UiPath IXP", "Agent Builder", "Maestro", "Automation Cloud", "Blue Prism v7", "GitHub Actions", "UiPath CLI", "Automation Hub"]
    },
    {
        id: "tcs",
        role: "Digital Technologies Leader · Technical Solution Architect",
        company: "Tata Consultancy Services",
        period: "Dec 2023 — Dec 2025",
        description: "Led a 25-person onsite and offshore team across four scrum teams, and built the UiPath and Blue Prism platform behind 200+ bots in 3 regions at 99.9% uptime.",
        highlights: [
            "Infrastructure: Set up multi-node, high-availability Orchestrator and Blue Prism v7.1.2 on-premise, on Azure, and on AWS, and upgraded Blue Prism from v6.8 to v7.1.2 across 3 environments with no downtime.",
            "Migration: Moved 90 Blue Prism processes to UiPath in 14 months and retired 40 Blue Prism licenses, saving about $450K a year.",
            "Standards & Reuse: Created the client's UiPath coding standards, SDD template, and a 40+ component C#/VB.Net library used by 5 lines of business, cutting effort per process by about 25%.",
            "Document AI: Designed document and email intake with UiPath IXP, Communications Mining, and Document Understanding, reaching 91% extraction accuracy across 8 document types on 40K documents a month.",
            "Pipeline: Assessed 120 opportunities with 6 lines of business and qualified 65 worth $5.2M in projected annual benefit.",
            "Version Control: Brought 150+ projects under GitHub within 6 months, with protected branches and a Workflow Analyzer CI pipeline."
        ],
        tech: ["UiPath", "Blue Prism v7.1.2", "UiPath IXP", "Communications Mining", "Document Understanding", "Autopilot", "Azure", "AWS", "GitHub Actions"]
    },
    {
        id: "millennium",
        role: "Technical Solution Architect",
        company: "Millennium Software",
        period: "Apr 2023 — Oct 2023",
        description: "Stood up a UiPath Automation Cloud tenant and a three-environment Blue Prism v6.10.4 landscape within six weeks, then led a 15-member team through migration and delivery.",
        highlights: [
            "Migration: Migrated 25 Blue Prism automations to UiPath in 6 months, redesigning about 20% of them to use REST APIs instead of UI automation.",
            "Email AI: Implemented Document Understanding and Communications Mining so that 85% of 15K inbound emails a month are classified automatically.",
            "Source Control: Set up Studio Git integration with GitHub and pull-request reviews for all 30 active projects.",
            "Pipeline: Assessed 40 opportunities and qualified 22 worth $1.8M in projected annual benefit."
        ],
        tech: ["Automation Cloud", "Blue Prism v6.10.4", "Document Understanding", "Communications Mining", "GitHub", "C#", "Azure"]
    },
    {
        id: "cognizant",
        role: "Solution Architect",
        company: "Cognizant",
        period: "Apr 2022 — Apr 2023",
        description: "Ran discovery with 8 business units and delivered 30+ complex Blue Prism and UiPath automations handling 500K transactions a year at 92% straight-through processing.",
        highlights: [
            "Discovery: Documented 55 candidates with UiPath Task Capture; 30 were approved with $2.1M in projected savings.",
            "Upgrades: Led Blue Prism upgrades from v6.8 to v6.10.4 for 2 clients, regression-testing 80+ processes with no P1 incidents.",
            "CI/CD: Piloted GitHub Actions and UiPath CLI to build and publish packages, cutting deployment errors by 60%.",
            "Document AI: Designed Document Understanding and AI Center models for invoices, with 88% extraction accuracy on 10K documents a month.",
            "Testing: Built Test Suite regression packs for 40 processes, cutting the UAT cycle by 30%."
        ],
        tech: ["UiPath", "Blue Prism v6.10.4", "Document Understanding", "AI Center", "Test Suite", "Task Capture", "GitHub Actions"]
    },
    {
        id: "wells-fargo",
        role: "Solution Architect",
        company: "Wells Fargo",
        period: "Jul 2020 — Apr 2022",
        description: "One of the lead architects on a 30+ member RPA team supporting 200+ production automations across banking operations, including KYC, loan servicing, and reconciliations.",
        highlights: [
            "Delivery: Personally delivered 20 Blue Prism processes to production, handling 300K transactions a year at a 96% success rate.",
            "Operations: Balanced workloads across 80+ runtime resources in Control Room, prepared about 15 CAB-approved releases a month, and supported yearly DR drills for the top 50 critical processes.",
            "UiPath Rollout: Moved Orchestrator to modern folders (40+ processes), rolled out attended automation to about 100 operations users, and built Insights dashboards for the business.",
            "Reuse: Built 15 custom VBOs and DLLs reused across 20 processes (about 30% less build effort) and 6 C# custom activities published as NuGet packages."
        ],
        tech: ["Blue Prism v6.8", "UiPath 2020.10", "REFramework", "Automation Hub", "Insights", "GitHub Enterprise", "C#", "VB.Net"]
    },
    {
        id: "genpact",
        role: "RPA Lead Developer",
        company: "Genpact LLC",
        period: "Oct 2017 — Sep 2019",
        description: "Led Blue Prism delivery from opportunity identification through PDD, FRD, and SDD to production support.",
        highlights: [
            "Requirements: Worked with SMEs and business stakeholders to create PDDs, FRDs, and SDDs.",
            "Object Design: Broke processes into reusable Object Studio objects and assembled them in Process Studio, reading input from Outlook, Excel, and PDF files.",
            "Operations: Managed robot workloads with Work Queues, secured credentials with Credential Manager, and monitored the environment through Control Room.",
            "Reliability: Applied exception-handling best practices and custom logging, and supported live processes through structured change control."
        ],
        tech: ["Blue Prism v6.2", "Work Queues", "Credential Manager", "MAPIEx", "C#", "SQL Server 2014"]
    },
    {
        id: "t2m",
        role: "RPA Developer",
        company: "T2M Consulting Services",
        period: "Jan 2015 — Sep 2017",
        description: "Implemented end-to-end robotic process automation in the banking sector using Blue Prism.",
        highlights: [
            "Bot Engineering: Built Application Modeller models and reusable Object Studio objects, assembled into Process Studio processes.",
            "Integration: Created VBScript integrations and reusable libraries with data externalization.",
            "Quality: Handled exceptions for every scenario and ran stress tests to prove the scalability and stability of the bots.",
            "Support: Reviewed and fixed production issues on live business processes."
        ],
        tech: ["Blue Prism", "Application Modeller", "Work Queues", "VBScript", ".NET", "SQL Server"]
    },
    {
        id: "java",
        role: "Java Developer",
        company: "HTC Global Services · Cenova Software Solutions",
        period: "Jun 2012 — Dec 2014",
        description: "Built enterprise web applications with Java/J2EE before moving into RPA.",
        highlights: [
            "Backend: Spring MVC REST controllers, Spring IoC, and Hibernate persistence with transaction management.",
            "Frontend: Responsive UIs with JSP, HTML, CSS, JavaScript, Bootstrap, and AngularJS.",
            "Data: SQL queries and stored procedures on PostgreSQL, and HQL with Hibernate.",
            "Engineering: Agile Scrum, JUnit, Maven, Log4j, and SVN, deployed to WebSphere and Tomcat."
        ],
        tech: ["Java/J2EE", "Spring MVC", "Hibernate", "AngularJS", "PostgreSQL", "Maven"]
    }
];

// Case studies are assembled from the resume's numbers — review the wording before publishing.
// `flow` is the architecture diagram, left to right; it also draws the card artwork.
export const PROJECTS = [
    {
        id: "agentic",
        title: "Agentic Workflows with Agent Builder & Maestro",
        category: "UiPath Agent Builder · Maestro",
        context: "MSR Technologies",
        description: "Agentic workflows where AI agents, robots, and people work together on exception-heavy processes, orchestrated end to end with UiPath Maestro.",
        metric: { value: "55%", label: "fewer manual handoffs" },
        caseStudy: {
            challenge: "Processes with a lot of exceptions kept bouncing between bots and people, creating constant manual handoffs.",
            approach: [
                "UiPath Agent Builder agents for the exception-heavy steps",
                "Robots for the rule-based work they already handled well",
                "People kept in the loop where the process needs them",
                "UiPath Maestro orchestrating agents, robots, and people end to end"
            ],
            flow: ["Exception-heavy case", "UiPath robots", "Agent Builder agents", "People in the loop", "Maestro orchestration"],
            outcome: "Manual handoffs cut by 55% on processes with a high rate of exceptions."
        }
    },
    {
        id: "idp",
        title: "Intelligent Document Processing with UiPath IXP",
        category: "UiPath IXP · Action Center",
        context: "MSR Technologies",
        description: "UiPath IXP (Intelligent Xtraction and Processing) solutions for invoices, claims, and customer correspondence, with business validation in Action Center.",
        metric: { value: "94%", label: "straight-through processing" },
        caseStudy: {
            challenge: "A high monthly volume of invoices, claims, and customer correspondence needed accurate data extraction without manual keying.",
            approach: [
                "UiPath IXP extraction for invoices, claims, and customer correspondence",
                "Validation by the business through Action Center",
                "Straight-through processing for documents that need no review"
            ],
            flow: ["Invoices, claims & mail", "UiPath IXP extraction", "Action Center validation", "Straight-through processing"],
            outcome: "30K+ documents a month at 94% straight-through processing, with business validation through Action Center."
        }
    },
    {
        id: "migration",
        title: "Blue Prism → UiPath Migration Factory",
        category: "Blue Prism · UiPath",
        context: "MSR Technologies · Tata Consultancy Services · Millennium Software",
        description: "A repeatable migration factory with conversion accelerators and reusable UiPath libraries, run across three programs without disrupting production.",
        metric: { value: "150+", label: "processes migrated" },
        caseStudy: {
            challenge: "Three programs needed to move off Blue Prism without disrupting the automations already running in production.",
            approach: [
                "Conversion assessment framework to size and sequence each process",
                "Conversion accelerators and a set of reusable UiPath libraries",
                "Redesign to REST APIs instead of UI automation where possible",
                "Retire Blue Prism licenses as processes cut over"
            ],
            flow: ["Blue Prism inventory", "Conversion assessment", "Accelerators + libraries", "UiPath rebuild & test", "Licenses retired"],
            outcome: "150+ processes migrated. At TCS, 90 processes in 14 months retired 40 Blue Prism licenses (about $450K a year); at MSR, libraries cut rebuild effort by about 35%."
        }
    },
    {
        id: "platform",
        title: "Enterprise RPA Platform & CI/CD",
        category: "Orchestrator · Azure · AWS · GitHub Actions",
        context: "Tata Consultancy Services · MSR Technologies",
        description: "High-availability UiPath and Blue Prism infrastructure across three regions, with GitHub-based source control and CI/CD replacing shared project exports.",
        metric: { value: "99.9%", label: "uptime for 200+ bots" },
        caseStudy: {
            challenge: "200+ bots across three regions needed a resilient platform, and development teams were still sharing exported project zip files.",
            approach: [
                "Multi-node, high-availability Orchestrator and Blue Prism v7.1.2 on-premise, on Azure, and on AWS",
                "Zero-downtime Blue Prism upgrades from v6.8 to v7.1.2",
                "GitHub repositories with protected branches, PR templates, and mandatory review",
                "GitHub Actions pipelines with UiPath CLI to analyze, test, and publish"
            ],
            flow: ["Studio project", "GitHub pull request", "Workflow Analyzer & tests", "UiPath CLI publish", "HA Orchestrator"],
            outcome: "99.9% uptime for 200+ bots in 3 regions, 150+ projects under version control, and release cycles cut from 5 days to same-day."
        }
    },
    {
        id: "coe",
        title: "RPA Center of Excellence Governance",
        category: "CoE · Standards · Production Support",
        context: "MSR Technologies",
        description: "Standards, architecture reviews, and a production support model for 100+ automations processing about 1.2M transactions a month.",
        metric: { value: "40%", label: "fewer production defects" },
        caseStudy: {
            challenge: "Multiple delivery teams were building and running 100+ production automations without shared standards.",
            approach: [
                "15+ policies covering design, development, naming, exception handling, logging, SDLC, and change management",
                "Weekly architecture review board and 30+ peer and code reviews a month",
                "Custom Workflow Analyzer rules enforcing Studio governance",
                "L1/L2/L3 production support coordinated across UiPath and Blue Prism"
            ],
            flow: ["Standards & policies", "Architecture review", "Workflow Analyzer rules", "Change management", "Production support"],
            outcome: "40% fewer production defects, 99.4% SLA adherence with P1s resolved in under 2 hours, and 100% Studio governance compliance."
        }
    }
];

export const SKILL_CATEGORIES = [
    {
        id: 'platforms',
        title: "RPA Platforms",
        icon: Bot,
        summary: "Deep delivery on UiPath and Blue Prism, with hands-on exposure to the rest.",
        skills: ["UiPath (Studio, Orchestrator, Automation Cloud)", "Blue Prism (v6.x – v7.x)", "Automation Anywhere", "OpenSpan", "Power Automate & Power Apps"]
    },
    {
        id: 'ai',
        title: "Agentic & AI",
        icon: BrainCircuit,
        summary: "Bringing judgment into automation with UiPath's document, language, and agent tooling.",
        skills: ["UiPath IXP", "Agent Builder & Maestro", "Document Understanding", "Communications Mining", "AI Center & Autopilot"]
    },
    {
        id: 'arch',
        title: "Architecture & Governance",
        icon: Layers,
        summary: "Frameworks and governance that keep a bot estate stable at scale.",
        skills: ["REFramework & Object Repository", "Orchestrator Queues & Action Center", "Work Queues & Control Room", "PDD / FRD / SDD Authoring", "Workflow Analyzer Rules & Code Review", "Change Management & L1–L3 Support"]
    },
    {
        id: 'devops',
        title: "DevOps & Cloud",
        icon: GitBranch,
        summary: "Source control, pipelines, and infrastructure that make releases routine.",
        skills: ["GitHub & GitHub Enterprise", "GitHub Actions + UiPath CLI", "Automation Ops & Test Suite", "Azure", "AWS"]
    },
    {
        id: 'dev',
        title: "Development",
        icon: Database,
        summary: "A full-stack engineering foundation behind every automation.",
        skills: ["C# & VB.Net", "Custom Activities, NuGet & VBOs", "SQL Server", "REST & SOAP Web Services", "Java/J2EE & Spring"]
    }
];

// Recommendations received on LinkedIn, quoted word for word. `quote` may be a list of paragraphs.
// `relationship` and `date` are as LinkedIn shows them for each recommendation.
export const TESTIMONIALS = [
    {
        name: "Suresh C. Ravi",
        role: "Lead Analytical Consultant at Wells Fargo",
        relationship: "Worked with Venkata at Aetna, on a different team",
        date: "August 2016",
        quote: [
            "Venkat and I worked in Aetna for 6 months. Though we were from different teams, I always hear great feedback about his work. He has great command in his technical skills along with an ability to relate, understand, and speak to the higher management. His high productivity was matched by the quality of his work.",
            "In addition to having a strong analytical skillset, he was a good listener. Venkat was a great team member and was always a pleasure to work with."
        ]
    },
    {
        name: "Jun Wu",
        role: "Distinguished Architect, Data Engineering, Data Science at Aetna/CVS",
        relationship: "Managed Venkata directly",
        date: "February 2016",
        quote: "Glad to work with Venkata in past several months at Aetna. He is a well-rounded full stack developer, developed an AngularJS based UI for our application, and helped us out during the busy open enrollment season."
    },
    {
        name: "Revanth Garlapati",
        role: "Data Analytics Leader",
        relationship: "Worked with Venkata on the same team",
        date: "April 2016",
        quote: "Venkata Krishna is a diligent and passionate programmer with keen enthusiasm for building java applications."
    }
];

// Field notes, one per platform. Practitioner advice in Venkata's voice, using results from the resume.
// Platform facts were checked against the official documentation linked in each note's `references` (Dec 2026).
export const NOTES = [
    {
        id: "uipath",
        platform: "UiPath",
        title: "Five habits that keep UiPath automations alive in production",
        excerpt: "Most UiPath failures I'm called in to fix aren't caused by the selector that broke. They're caused by a design with nowhere to put the failure.",
        sections: [
            {
                heading: "Separate business exceptions from system exceptions",
                paragraphs: [
                    "REFramework gives you this structure out of the box, and it's the most important design decision in an unattended process. A business rule exception, like a missing invoice number or a closed account, should fail that transaction once with a clear reason and never be retried. A system exception, like an application timeout or a stale selector, should be retried after the framework restarts the applications.",
                    "When both kinds land in the same Catch block, you get bots that retry bad data forever and give up on transient errors."
                ]
            },
            {
                heading: "Let Orchestrator queues own the work",
                paragraphs: [
                    "Put every unit of work in an Orchestrator queue, even when the process runs on a single robot. Queues give you Auto Retry for failed and abandoned items, enforced unique references to block duplicates, encrypted storage for sensitive data, and an audit trail the business can read without asking you. Scaling then becomes configuration: add robots, and the queue spreads the load."
                ]
            },
            {
                heading: "Treat UI descriptors as shared assets",
                paragraphs: [
                    "Selectors copied into fifty activities are fifty places to fix when an application updates. Object Repository stores each screen and element once, and publishing those descriptors in a library means one fix reaches every process that touches that application."
                ]
            },
            {
                heading: "Enforce standards with Workflow Analyzer, not reviews alone",
                paragraphs: [
                    "Reviewers get tired; rules don't. On my current program we turned our CoE standards for naming, logging, and exception handling into custom Workflow Analyzer rules, enforced through Automation Ops governance policies. Code reviews now focus on design instead of style, and Studio governance compliance is at 100%."
                ]
            },
            {
                heading: "Ship through a pipeline",
                paragraphs: [
                    "Exporting a project and uploading a package by hand is how the wrong version reaches production. Keep every project in Git, require a pull request to merge, and let a pipeline run UiPath CLI to analyze, test, pack, and deploy to Orchestrator. With GitHub Actions doing that work, our release cycle went from five days to the same day."
                ]
            }
        ],
        takeaway: "Design for the failure first. The happy path is the easy part.",
        references: [
            { label: "Robotic Enterprise Framework", href: "https://docs.uipath.com/studio/standalone/latest/user-guide/robotic-enterprise-framework" },
            { label: "Managing queues in Orchestrator", href: "https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator" },
            { label: "About Object Repository", href: "https://docs.uipath.com/studio/standalone/latest/user-guide/about-object-repository" },
            { label: "About Workflow Analyzer", href: "https://docs.uipath.com/studio/standalone/latest/user-guide/about-workflow-analyzer" },
            { label: "About UiPath CLI", href: "https://docs.uipath.com/cicd-integrations/standalone/2025.10/user-guide/about-uipath-cli" }
        ]
    },
    {
        id: "blue-prism",
        platform: "Blue Prism",
        title: "Blue Prism design rules I still teach every new developer",
        excerpt: "Blue Prism rewards discipline. Keep objects simple, processes readable, and Work Queues in charge, and an estate stays maintainable through upgrades and even a migration.",
        sections: [
            {
                heading: "Objects talk to applications. Processes make decisions.",
                paragraphs: [
                    "A business object should do one thing: interact with an application. Navigate, read, write, wait. No business rules. Processes hold the logic and never touch an application directly. When that line holds, a UI change means fixing one object and a rule change means fixing one process.",
                    "At Wells Fargo, 15 custom VBOs and DLLs built this way were reused across 20 processes and cut build effort by about 30%."
                ]
            },
            {
                heading: "Wait on state, and fail loudly",
                paragraphs: [
                    "Most flaky bots I've debugged had fixed sleeps where a Wait stage belonged. Wait on the condition you actually need, such as an element existing or a window being ready, and give every wait a timeout that throws a clear exception. A bot that fails fast with a precise message is far cheaper to support than one that slowly clicks the wrong field."
                ]
            },
            {
                heading: "Let Work Queues drive the workload",
                paragraphs: [
                    "Give every item a meaningful key and tags for reporting. Configure the queue to retry exceptions automatically, because by default it doesn't retry at all, and keep business exceptions out of those retries. Then schedule runtime resources from Control Room against the queue.",
                    "At Wells Fargo I balanced workloads across 80+ runtime resources this way so daily volumes finished inside the business SLA windows."
                ]
            },
            {
                heading: "Keep secrets and sessions out of the process",
                paragraphs: [
                    "Store every credential in Credential Manager, use Login Agent to sign runtime resources in, and use environment locks wherever two sessions must not share the same resource or file at the same time."
                ]
            },
            {
                heading: "Upgrade like it's a release",
                paragraphs: [
                    "Upgrades are where weak estates show their cracks. Treat each one like a release, with a regression pack, a rollback plan, and release packages moved between environments with Release Manager. That's how we took two clients from v6.8 to v6.10.4 with 80+ processes regression-tested and no P1 incidents, and later moved v6.8 to v7.1.2 across three environments without downtime.",
                    "This matters now: SS&C has announced end-of-life for Blue Prism Enterprise version 6, so v6 estates need a path to version 7, either on-premise or on Blue Prism Cloud."
                ]
            },
            {
                heading: "Good design makes migration cheaper",
                paragraphs: [
                    "Clean object and process separation also pays off if you later move to UiPath: objects map naturally to libraries and processes to workflows. It's a large part of why our migration factory could lean on reusable libraries and cut rebuild effort by about 35%."
                ]
            }
        ],
        takeaway: "Every shortcut in Blue Prism gets paid back, with interest, at upgrade time.",
        references: [
            { label: "Work queues", href: "https://documentation.blueprism.com/bp-7-5/en-us/helpQueues.htm" },
            { label: "Exception types", href: "https://documentation.blueprism.com/bp-7-5/en-us/helpExceptions.htm" },
            { label: "Wait stage", href: "https://documentation.blueprism.com/bp-7-5/en-us/frmStagePropertiesWait.htm" },
            { label: "Credential manager", href: "https://documentation.blueprism.com/bp-7-5/en-us/helpCredentials.htm" },
            { label: "Environment locking", href: "https://documentation.blueprism.com/bp-7-5/en-us/helpEnvironmentLocking.htm" },
            { label: "Release Manager", href: "https://documentation.blueprism.com/bp-7-5/en-us/relman.html" },
            { label: "Blue Prism Enterprise version 6 end-of-life", href: "https://documentation.blueprism.com/en-us/eol/version-6.htm" }
        ]
    },
    {
        id: "power-automate",
        platform: "Power Automate",
        title: "Where Power Automate fits next to enterprise RPA",
        excerpt: "Power Automate isn't a cheaper UiPath, and UiPath isn't an expensive Power Automate. The programs that get value from both decide early which work goes where, and govern the low-code side from day one.",
        sections: [
            {
                heading: "Know the two halves of the product",
                paragraphs: [
                    "Cloud flows connect services through connectors and APIs: an email arrives, a file lands in SharePoint, an approval completes in Teams. Desktop flows, built in Power Automate for desktop, automate the UI of Windows and web applications. Many teams discover cloud flows only after building desktop flows for work a connector could have handled more reliably."
                ]
            },
            {
                heading: "A rule of thumb for what goes where",
                points: [
                    "Power Automate: Microsoft 365-centric, event-driven work, approvals, and notifications at moderate volume, especially when the people closest to the process can build and own it.",
                    "UiPath or Blue Prism: high-volume, unattended, multi-application processes with strict SLAs, complex exception handling, and centrally managed robots and queues.",
                    "Both: Power Automate as the trigger and approval layer, handing heavy processing to enterprise automations through their APIs."
                ]
            },
            {
                heading: "Govern before you scale",
                paragraphs: [
                    "Low-code programs struggle when governance arrives after the two-hundredth flow. Before opening the doors, set up separate development, test, and production environments, and data policies (formerly called DLP policies) that decide which connectors can be used together. Package every flow that's meant to last in a solution, which is how Power Platform moves components between environments.",
                    "For visibility, use the inventory, usage, and monitoring views in the Power Platform admin center. Microsoft no longer actively maintains the older CoE Starter Kit and has moved its core capabilities into the admin center."
                ]
            },
            {
                heading: "Pair it with Power Apps",
                paragraphs: [
                    "Many citizen-developer requests are really a form plus a workflow. Pairing Power Apps with Power Automate gives the business a front end without another custom application. On one program we ran a proof of concept covering 12 citizen-developer use cases this way, and defined the low-code governance model alongside it."
                ]
            }
        ],
        takeaway: "Choose the platform per process, not per program, and put governance in place before adoption takes off.",
        references: [
            { label: "Overview of cloud flows", href: "https://learn.microsoft.com/en-us/power-automate/overview-cloud" },
            { label: "Introduction to desktop flows", href: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction" },
            { label: "Data policies", href: "https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention" },
            { label: "ALM with Power Platform", href: "https://learn.microsoft.com/en-us/power-platform/alm/overview-alm" },
            { label: "CoE Starter Kit transition to the admin center", href: "https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit" }
        ]
    }
];
