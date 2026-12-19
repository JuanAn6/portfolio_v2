import type es from "./es";

const en: typeof es = {
    languageLabel: "Language",
    themeLabel: "Toggle theme",
    menuLabel: "Toggle menu",
    workingOnThis: "Available soon!",
    languageOptions: {
        es: "Español",
        en: "English",
        ca: "Català"
    },
    nav: {
        home: "Home",
        projects: "Projects",
        about_me: "About me",
        portfolio: "Portfolio",
        my_name: "Juan Antonio",
        legal: "Legal notice",
        sitemap: "Site map",
    },
    footer: {
        rights: "All rights reserved.",
        navLabel: "Legal links",
    },
    legal: {
        title: "Legal notice",
        intro: "In compliance with the duty of information set out in article 10 of Spanish Law 34/2002, of 11 July, on Information Society Services and Electronic Commerce (LSSICE), the identifying details of the owner of this website are given below.",
        identification: {
            kicker: "Owner",
            name: "Name",
            nif: "Tax ID (NIF)",
            location: "Location",
            email: "Email",
            site: "Website",
        },
        termsKicker: "Terms",
        lastUpdatedLabel: "Last updated",
        lastUpdated: "26 August 2026",
        sections: [
            {
                title: "Purpose",
                body: "This legal notice governs the use of the website named above, owned by the person identified in the section above. The site is purely informative: it presents its owner's professional background and personal projects. No products or services are sold through it, and no financial transactions of any kind take place on it.",
            },
            {
                title: "Terms of use",
                body: "Access to the site is free of charge and requires no registration. Browsing it makes you a user and implies acceptance of this legal notice. Users undertake to use the site in accordance with the law, good faith and public order, and to refrain from any conduct that could damage, overload, disable or disrupt its normal operation.",
            },
            {
                title: "Intellectual and industrial property",
                body: "The texts, images, source code, design and other contents of the site belong to its author or to third parties who have authorised their use, and are protected by intellectual and industrial property law. Their reproduction, distribution, public communication or transformation without express authorisation is prohibited, except for occasional quotation citing the source and linking to the original. The code of projects published in public repositories is governed by whatever licence each repository states.",
            },
            {
                title: "Links to third-party sites",
                body: "The site contains links to third-party pages, such as professional networks or code repositories. Those links are offered for reference only: the owner does not control their contents or their privacy policies and therefore accepts no responsibility for them.",
            },
            {
                title: "Disclaimer",
                body: "Information is provided as is, for informational purposes, and may become outdated. The owner is not liable for any damage arising from its use, nor for interruptions, technical errors or unavailability of the service, without prejudice to taking reasonable measures to prevent them.",
            },
            {
                title: "Personal data and cookies",
                body: "This site has no contact forms and collects no personal data from its visitors. Only an email address is provided: if you write to it, your data will be processed for the sole purpose of replying to you and will not be shared with third parties. The site uses no analytics, profiling or advertising cookies either; it only uses the browser's local storage to remember your chosen language and theme, which is strictly necessary to provide the service the user has requested and, under article 22.2 of the LSSICE, requires no prior consent.",
            },
            {
                title: "Applicable law and jurisdiction",
                body: "This legal notice is governed by Spanish law. For any dispute arising from access to or use of the site, the parties submit to the courts of the owner's domicile, unless applicable rules mandatorily provide for a different venue.",
            },
        ],
    },
    sitemap: {
        title: "Site map",
        introduction: "Every page on this site, in the selected language.",
        kickerPages: "Pages",
        kickerProjects: "Projects",
        kickerLegal: "Legal",
        kickerLanguages: "Languages",
        languagesIntro: "The whole site is also available in these languages.",
    },
    home: {
        profile: "Profile",
        title: "Hello, I'm Juan Antonio García Jiménez",
        subtitle: "Web and cross platform developer",
        introduce_my_self: "I have over three years of experience in web application development, working from backend logic and database to building clear and functional interfaces.",
        introduce_my_characteristics: "I am characterized by maintaining a proactive, curious, and demanding attitude toward my own work. I always seek to learn more, improve my skills, and contribute real value to every project.",
        introduce_my_objectives: "My goal is to continue growing professionally while contributing on teams and products that have an impact.",
        cta_projects: "View projects",
        cta_contact: "Get in touch",
        featured: "Featured projects",
        view_all: "All projects",
        contact_title: "Shall we talk?",
        contact_text: "You can email me or find me on LinkedIn and GitHub.",
    },
    about: {
        title: "About me",
        intro: "Web and cross platform developer. I work daily with the whole life cycle of a business application: data model, server logic, interface and deployment. I am equally comfortable talking to the people who will use the tool and leaving it running in production.",
        experience: {
            kicker: "Experience",
            items: [
                {
                    role: "Software developer",
                    company: "Creagia",
                    url: "https://creagia.com",
                    period: "2026 — Present",
                    stack: ["Laravel", "Filament", "Node", "React", "Docker"],
                    tasks: [],
                },
                {
                    role: "Custom application developer",
                    company: "Databis",
                    url: "https://databis.net",
                    period: "2023 — 2026",
                    tasks: [
                        "Development of web and mobile applications for internal company management, with automatic report generation and delivery.",
                        "Database design and administration.",
                        "Application deployment to development environments and production.",
                        "Handling client and user queries, and interpreting and implementing new features.",
                    ],
                },
            ],
        },
        education: {
            kicker: "Education",
            items: [
                {
                    title: "Cross Platform Application Development (DAM)",
                    level: "Higher Vocational Degree",
                    period: "2024 — 2025",
                    stack: "Java, Python, Hibernate, Odoo, C, C#, MongoDB, SQL Server…",
                },
                {
                    title: "Web Application Development (DAW)",
                    level: "Higher Vocational Degree",
                    period: "2022 — 2024",
                    stack: "Laravel, Vue, React, Node, MySQL, Apache2, Nginx…",
                },
            ],
        },
        skills: {
            kicker: "Technologies",
            groups: [
                { label: "Backend", items: ["Laravel", "Node", "Java", "C#", "C", "Python", "Hibernate"] },
                { label: "Frontend", items: ["Vue", "React", "Astro", "Tailwind"] },
                { label: "Data", items: ["MySQL", "SQL Server", "MongoDB", "Database design"] },
                { label: "Systems", items: ["Apache2", "Nginx", "Production deployment", "Odoo"] },
            ],
        },
        languages: {
            kicker: "Languages",
            items: ["Spanish", "Catalan", "English"],
        },
        strengths: {
            kicker: "Strengths",
            items: [
                "A proactive person: I learn fast and adapt easily.",
                "I enjoy talking to clients, understanding what they need and how I can help them.",
                "I enjoy working as part of a team.",
                "Reliable, organised and punctual.",
            ],
        },
        extra: {
            kicker: "Details",
            items: [
                "Driving licence",
                "Own car",
                "Available to travel",
            ],
        },
    },
    projects: {
        title: "Projects",
        show_details:"Show details",
        introduction: "This is a small collection of projects I have done during my years of study and during my free time.",
        developing: "Developing",
        tab_info: "Information",
        tab_technical: "Technical details",
    },
    article: {
        pendingImage: "Screenshot pending",
        captureFrom: "Capture from",
        saveTo: "Save to",
    }
};

export default en;
