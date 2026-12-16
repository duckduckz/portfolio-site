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

    it('defines all five project illustrations', () => {
        expect(assets.projects).toEqual({
            cloudboardArena: `${assetBasePath}/projects/cloudboard-arena.webp`,

            historyAssistant: `${assetBasePath}/projects/history-assistant.svg`,

            craftPatternAi: `${assetBasePath}/projects/craftpattern-ai.webp`,

            mtgRulesAssistant: `${assetBasePath}/projects/mtg-rules-assistant.webp`,

            invariantGuardian: `${assetBasePath}/projects/invariant-guardian.webp`,
        });
    });

    it('uses unique supported image paths for project illustrations', () => {
        const paths = Object.values(assets.projects);

        expect(paths).toHaveLength(5);

        expect(new Set(paths).size).toBe(paths.length);

        for (const path of paths) {
            expect(path).toMatch(/\.(webp|svg)$/);
        }
    });

    it('defines the HistoryAssistant architecture diagram', () => {
        expect(assets.projectDiagrams.historyAssistant).toBe(
            `${assetBasePath}/diagrams/history-assistant-architecture.svg`,
        );
    });

    it('defines the public resume document path', () => {
        expect(assets.documents.resume).toBe(`${assetBasePath}/documents/resume.pdf`);
    });

    it('defines the MTG Rules Assistant architecture diagram', () => {
        expect(assets.projectDiagrams.mtgRulesAssistant).toBe(
            `${assetBasePath}/diagrams/mtg-rules-assistant-architecture.svg`,
        );
    });
});
