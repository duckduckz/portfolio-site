import { describe, expect, it } from 'vitest';

import { getProjectPath } from '@/app/routes';

import { projects } from '@/data/projects';

import { getPageSeo, getSiteOrigin, homeSeo, notFoundSeo, projectSeo } from './seoPages';

describe('portfolio seo', () => {
    it('defines metadata for the homepage', () => {
        expect(getPageSeo('/')).toEqual(homeSeo);
    });

    it('defines metadata for every registered project', () => {
        const expectedPaths = projects.map((project) => getProjectPath(project.slug));

        expect(projectSeo.map((page) => page.path)).toEqual(expectedPaths);
    });

    it.each(projects)('defines the title for $name', (project) => {
        const metadata = getPageSeo(getProjectPath(project.slug));

        expect(metadata.title).toBe(`${project.name} | Yaya Zhang`);

        expect(metadata.description.trim().length).toBeGreaterThan(0);
    });

    it('normalizes trailing slashes', () => {
        expect(getPageSeo('/projects/cloudboard-arena/')).toEqual(
            getPageSeo('/projects/cloudboard-arena'),
        );
    });

    it('identifies unknown routes', () => {
        expect(getPageSeo('/projects/unknown')).toEqual(notFoundSeo);
    });
});

describe('getSiteOrigin', () => {
    it('accepts a secure public origin', () => {
        expect(getSiteOrigin('https://example.com/')).toBe('https://example.com');
    });

    it.each([
        undefined,
        '',
        'not-a-url',
        'http://example.com',
        'https://example.com/projects',
        'https://example.com?query=1',
        'https://example.com/#about',
        'https://user:password@example.com',
    ])('rejects invalid public origins: %s', (value) => {
        expect(getSiteOrigin(value)).toBeUndefined();
    });
});
