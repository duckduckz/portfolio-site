const assetBasePath = `${import.meta.env.BASE_URL}assets`;

export const assets = {
    branding: {
        logo: `${assetBasePath}/branding/logo.svg`,
        favicon: `${assetBasePath}/branding/favicon.svg`,
    },

    decorations: {
        mountainLandscape: `${assetBasePath}/decorations/mountain-landscape.svg`,
    },

    illustrations: {
        heroDeveloper: `${assetBasePath}/illustrations/hero-developer.webp`,

        projectsDeveloper: `${assetBasePath}/illustrations/projects-developer.webp`,

        skillsDeveloper: `${assetBasePath}/illustrations/skills-developer.webp`,

        aboutDeveloper: `${assetBasePath}/illustrations/about-developer.webp`,

        contactDeveloper: `${assetBasePath}/illustrations/contact-developer.webp`,

        projectDetailDeveloper: `${assetBasePath}/illustrations/project-detail-developer.webp`,
    },

    projects: {
        cloudboardArena: `${assetBasePath}/projects/cloudboard-arena.webp`,
        historyAssistant: `${assetBasePath}/projects/history-assistant.svg`,

        craftPatternAi: `${assetBasePath}/projects/craftpattern-ai.webp`,

        mtgRulesAssistant: `${assetBasePath}/projects/mtg-rules-assistant.webp`,

        invariantGuardian: `${assetBasePath}/projects/invariant-guardian.webp`,
    },

    projectHeaders: {
        cloudboardArena: `${assetBasePath}/projects/cloudboard-arena-hero.webp`,
    },

    projectDiagrams: {
        cloudboardArena: `${assetBasePath}/diagrams/cloudboard-arena-architecture.svg`,
        historyAssistant: `${assetBasePath}/diagrams/history-assistant-architecture.svg`,

        craftPatternAi: `${assetBasePath}/diagrams/craftpattern-ai-architecture.svg`,
        mtgRulesAssistant: `${assetBasePath}/diagrams/mtg-rules-assistant-architecture.svg`,
    },

    documents: {
        resume: `${assetBasePath}/documents/resume.pdf`,
    },
} as const;
