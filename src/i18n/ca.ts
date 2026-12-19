import type es from "./es";

const ca: typeof es = {
    languageLabel: "Idioma",
    themeLabel: "Canviar tema",
    menuLabel: "Obrir menú",
    workingOnThis: "Disponible ben aviat!",
    languageOptions: {
        es: "Español",
        en: "English",
        ca: "Català"
    },
    nav: {
        home: "Inici",
        projects: "Projectes",
        about_me: "Sobre mi",
        portfolio: "Portafoli",
        my_name: "Juan Antonio",
        legal: "Avís legal",
        sitemap: "Mapa del lloc",
    },
    footer: {
        rights: "Tots els drets reservats.",
        navLabel: "Enllaços legals",
    },
    legal: {
        title: "Avís legal",
        intro: "En compliment del deure d'informació recollit a l'article 10 de la Llei 34/2002, d'11 de juliol, de Serveis de la Societat de la Informació i de Comerç Electrònic (LSSICE), tot seguit es faciliten les dades identificatives del titular d'aquest lloc web.",
        identification: {
            kicker: "Titular",
            name: "Nom",
            nif: "NIF",
            location: "Ubicació",
            email: "Correu electrònic",
            site: "Lloc web",
        },
        termsKicker: "Condicions",
        lastUpdatedLabel: "Última actualització",
        lastUpdated: "26 d'agost de 2026",
        sections: [
            {
                title: "Objecte",
                body: "Aquest avís legal regula l'ús del lloc web indicat més amunt, del qual és titular la persona identificada a l'apartat anterior. El lloc té caràcter exclusivament informatiu: presenta la trajectòria professional i els projectes personals del seu titular. No s'hi comercialitzen productes ni serveis, ni s'hi fan transaccions econòmiques de cap mena.",
            },
            {
                title: "Condicions d'ús",
                body: "L'accés al lloc és gratuït i no requereix registre previ. Navegar-hi atribueix la condició d'usuari i implica l'acceptació d'aquest avís legal. L'usuari es compromet a fer-ne un ús conforme a la llei, a la bona fe i a l'ordre públic, i a abstenir-se de qualsevol conducta que pugui danyar, sobrecarregar, inutilitzar o impedir el funcionament normal del lloc.",
            },
            {
                title: "Propietat intel·lectual i industrial",
                body: "Els textos, les imatges, el codi font, el disseny i la resta de continguts del lloc són titularitat del seu autor o de tercers que n'han autoritzat l'ús, i estan protegits per la normativa de propietat intel·lectual i industrial. Se'n prohibeix la reproducció, distribució, comunicació pública o transformació sense autorització expressa, llevat de la citació puntual amb indicació de la font i enllaç a l'original. El codi dels projectes publicats en dipòsits públics es regeix per la llicència que indiqui cada dipòsit.",
            },
            {
                title: "Enllaços a llocs de tercers",
                body: "El lloc conté enllaços a pàgines de tercers, com ara xarxes professionals o dipòsits de codi. Aquests enllaços s'ofereixen només com a referència: el titular no en controla els continguts ni les polítiques de privacitat i, per tant, no n'assumeix cap responsabilitat.",
            },
            {
                title: "Exclusió de responsabilitat",
                body: "La informació s'ofereix tal com és, amb finalitats divulgatives, i pot quedar desactualitzada. El titular no respon dels danys que se'n puguin derivar de l'ús, ni de les interrupcions, errors tècnics o indisponibilitats del servei, sens perjudici que hi posarà els mitjans raonables per evitar-los.",
            },
            {
                title: "Dades personals i galetes",
                body: "Aquest lloc no disposa de formularis de contacte i no recull dades personals de qui el visita. Només s'hi facilita una adreça de correu electrònic: si hi escrius, les teves dades es tractaran amb l'única finalitat de respondre't i no es cediran a tercers. El lloc tampoc no fa servir galetes d'anàlisi, de perfilat ni publicitàries; només empra l'emmagatzematge local del navegador per recordar l'idioma i el tema triats, cosa estrictament necessària per prestar el servei que el mateix usuari sol·licita i que, d'acord amb l'article 22.2 de la LSSICE, no requereix consentiment previ.",
            },
            {
                title: "Legislació aplicable i jurisdicció",
                body: "Aquest avís legal es regeix per la legislació espanyola. Per a qualsevol controvèrsia derivada de l'accés o l'ús del lloc, les parts se sotmeten als jutjats i tribunals del domicili del titular, llevat que la normativa aplicable disposi imperativament un altre fur.",
            },
        ],
    },
    sitemap: {
        title: "Mapa del lloc",
        introduction: "Totes les pàgines d'aquest lloc, en l'idioma seleccionat.",
        kickerPages: "Pàgines",
        kickerProjects: "Projectes",
        kickerLegal: "Legal",
        kickerLanguages: "Idiomes",
        languagesIntro: "El lloc sencer també està disponible en aquests idiomes.",
    },
    home: {
        profile: "Perfil",
        title: "Hola, soc Juan Antonio García Jiménez",
        subtitle: "Desenvolupador d'aplicacions web i multiplataforma",
        introduce_my_self: "Tinc més de tres anys d'experiència en el desenvolupament d'aplicacions web, treballant des de la lògica del backend i la base de dades fins a la construcció d'interfícies clares i funcionals.",
        introduce_my_characteristics: "Em caracteritzo per mantenir una actitud proactiva, curiosa i exigent amb la meva pròpia feina. Sempre busco aprendre més, millorar les meves habilitats i aportar valor real a cada projecte.",
        introduce_my_objectives: "El meu objectiu és continuar creixent professionalment mentre contribueixo en equips i productes que tinguin impacte.",
        cta_projects: "Veure projectes",
        cta_contact: "Contactar",
        featured: "Projectes destacats",
        view_all: "Tots els projectes",
        contact_title: "En parlem?",
        contact_text: "Em pots escriure per correu o trobar-me a LinkedIn i GitHub.",
    },
    about: {
        title: "Sobre mi",
        intro: "Desenvolupador d'aplicacions web i multiplataforma. Treballo cada dia amb el cicle complet d'una aplicació de gestió: model de dades, lògica de servidor, interfície i desplegament. Em moc amb la mateixa soltesa parlant amb qui farà servir l'eina que deixant-la funcionant en producció.",
        experience: {
            kicker: "Experiència",
            items: [
                {
                    role: "Desenvolupador de programari",
                    company: "Creagia",
                    url: "https://creagia.com",
                    period: "2026 — Actualitat",
                    stack: ["Laravel", "Filament", "Node", "React", "Docker"],
                    tasks: [],
                },
                {
                    role: "Desenvolupador d'aplicacions a mida",
                    company: "Databis",
                    url: "https://databis.net",
                    period: "2023 — 2026",
                    tasks: [
                        "Desenvolupament d'aplicacions web i mòbils per a la gestió interna d'empreses, amb generació i enviament automàtic d'informes.",
                        "Gestió i disseny de bases de dades.",
                        "Desplegament d'aplicacions en entorns de desenvolupament i en producció.",
                        "Atenció a consultes de clients i usuaris, i interpretació i implementació de noves funcionalitats.",
                    ],
                },
            ],
        },
        education: {
            kicker: "Formació",
            items: [
                {
                    title: "Desenvolupament d'Aplicacions Multiplataforma (DAM)",
                    level: "Grau Superior",
                    period: "2024 — 2025",
                    stack: "Java, Python, Hibernate, Odoo, C, C#, MongoDB, SQL Server…",
                },
                {
                    title: "Desenvolupament d'Aplicacions Web (DAW)",
                    level: "Grau Superior",
                    period: "2022 — 2024",
                    stack: "Laravel, Vue, React, Node, MySQL, Apache2, Nginx…",
                },
            ],
        },
        skills: {
            kicker: "Tecnologies",
            groups: [
                { label: "Backend", items: ["Laravel", "Node", "Java", "C#", "C", "Python", "Hibernate"] },
                { label: "Frontend", items: ["Vue", "React", "Astro", "Tailwind"] },
                { label: "Dades", items: ["MySQL", "SQL Server", "MongoDB", "Disseny de bases de dades"] },
                { label: "Sistemes", items: ["Apache2", "Nginx", "Desplegament en producció", "Odoo"] },
            ],
        },
        languages: {
            kicker: "Idiomes",
            items: ["Castellà", "Català", "Anglès"],
        },
        strengths: {
            kicker: "Aptituds",
            items: [
                "Persona proactiva: aprenc de pressa i tinc capacitat d'adaptació.",
                "M'agrada parlar amb els clients, entendre què necessiten i en què els puc ajudar.",
                "M'agrada treballar en equip.",
                "Responsable, organitzat i puntual.",
            ],
        },
        extra: {
            kicker: "Informació",
            items: [
                "Carnet de conduir",
                "Cotxe propi",
                "Disponibilitat per viatjar",
            ],
        },
    },
    projects: {
        title: "Projectes",
        show_details: "Veure detalls",
        introduction: "Aquesta és una petita col·lecció de projectes que he fet durant els anys d'estudi i durant el meu temps lliure.",
        developing: "Desenvolupant",
        tab_info: "Informació",
        tab_technical: "Detalls tècnics",
    },
    article: {
        pendingImage: "Captura pendent",
        captureFrom: "Capturar des de",
        saveTo: "Desar a",
    }
};

export default ca;
