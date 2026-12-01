import { describe, expect, it } from 'vitest';

import { assets } from '@/lib/assets';

describe('assets', () => {
    it('defines the branding asset paths', () => {
        expect(assets.branding.logo).toBe(`${import.meta.env.BASE_URL}assets/branding/logo.svg`);

        expect(assets.branding.favicon).toBe(
            `${import.meta.env.BASE_URL}assets/branding/favicon.svg`,
        );
    });

    it('defines the hero illustration path', () => {
        expect(assets.illustrations.heroDeveloper).toBe(
            `${import.meta.env.BASE_URL}assets/illustrations/hero-developer.webp`,
        );
    });

    it('defines WebP paths for all page illustrations', () => {
        const illustrationPaths = Object.values(assets.illustrations);

        expect(illustrationPaths).toHaveLength(4);

        illustrationPaths.forEach((path) => {
            expect(path).toMatch(/\.webp$/);
        });
    });

    it('defines WebP paths for all project illustrations', () => {
        const projectPaths = Object.values(assets.projects);

        expect(projectPaths).toHaveLength(4);

        projectPaths.forEach((path) => {
            expect(path).toMatch(/\.webp$/);
        });
    });
});
