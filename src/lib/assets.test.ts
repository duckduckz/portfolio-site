import { describe, expect, it } from 'vitest';

import { assets } from '@/lib/assets';

const assetBasePath = `${import.meta.env.BASE_URL}assets`;

describe('assets', () => {
    it('defines the branding asset paths', () => {
        expect(assets.branding).toEqual({
            logo: `${assetBasePath}/branding/logo.svg`,

            favicon: `${assetBasePath}/branding/favicon.svg`,
        });
    });

    it('defines the shared mountain decoration', () => {
        expect(assets.decorations.mountainLandscape).toBe(
            `${import.meta.env.BASE_URL}assets/decorations/mountain-landscape.svg`,
        );
    });

    it('defines all six page illustrations', () => {
        expect(assets.illustrations).toEqual({
            heroDeveloper: `${assetBasePath}/illustrations/hero-developer.webp`,

            projectsDeveloper: `${assetBasePath}/illustrations/projects-developer.webp`,

            skillsDeveloper: `${assetBasePath}/illustrations/skills-developer.webp`,

            aboutDeveloper: `${assetBasePath}/illustrations/about-developer.webp`,

            contactDeveloper: `${assetBasePath}/illustrations/contact-developer.webp`,

            projectDetailDeveloper: `${assetBasePath}/illustrations/project-detail-developer.webp`,
        });
    });

    it('uses unique WebP paths for page illustrations', () => {
        const paths = Object.values(assets.illustrations);

        expect(paths).toHaveLength(6);

        expect(new Set(paths).size).toBe(paths.length);

        for (const path of paths) {
            expect(path).toMatch(/\.webp$/);
        }
    });

    it('defines all four project illustrations', () => {
        expect(assets.projects).toEqual({
            cloudboardArena: `${assetBasePath}/projects/cloudboard-arena.webp`,

            craftPatternAi: `${assetBasePath}/projects/craftpattern-ai.webp`,

            mtgRulesAssistant: `${assetBasePath}/projects/mtg-rules-assistant.webp`,

            invariantGuardian: `${assetBasePath}/projects/invariant-guardian.webp`,
        });
    });

    it('uses unique WebP paths for project illustrations', () => {
        const paths = Object.values(assets.projects);

        expect(paths).toHaveLength(4);

        expect(new Set(paths).size).toBe(paths.length);

        for (const path of paths) {
            expect(path).toMatch(/\.webp$/);
        }
    });

    it('defines the CloudBoard Arena header illustration', () => {
        expect(assets.projectHeaders.cloudboardArena).toBe(
            `${assetBasePath}/projects/cloudboard-arena-hero.webp`,
        );
    });
});
