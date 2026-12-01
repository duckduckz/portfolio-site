const assetBasePath = `${import.meta.env.BASE_URL}assets`;

export const assets = {
    branding: {
        logo: `${assetBasePath}/branding/logo.svg`,
        favicon: `${assetBasePath}/branding/favicon.svg`,
    },

    illustrations: {
        heroDeveloper: `${assetBasePath}/illustrations/hero-developer.webp`,
        experienceDeveloper: `${assetBasePath}/illustrations/experience-developer.webp`,
        education: `${assetBasePath}/illustrations/education.webp`,
        contactDeveloper: `${assetBasePath}/illustrations/contact-developer.webp`,
    },

    projects: {
        cloudboardArena: `${assetBasePath}/projects/cloudboard-arena.webp`,
        craftPatternAi: `${assetBasePath}/projects/craftpattern-ai.webp`,
        mtgRulesAssistant: `${assetBasePath}/projects/mtg-rules-assistant.webp`,
        invariantGuardian: `${assetBasePath}/projects/invariant-guardian.webp`,
    },
} as const;
