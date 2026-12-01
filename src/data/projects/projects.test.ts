import { describe, expect, it } from 'vitest';

import { getProjectPath } from '@/app/routes';
import { projects } from '@/data/projects';
import { cloudboardArena } from '@/data/projects/cloudboardArena';
import { assets } from '@/lib/assets';
import { getProjectLinks } from '@/lib/projectLinks';

import type { Project } from '@/types/project';

describe('Portfolio projects', () => {
    it('defines unique project identifiers and valid slugs', () => {
        const ids = projects.map((project) => project.id);

        const slugs = projects.map((project) => project.slug);

        expect(new Set(ids).size).toBe(ids.length);

        expect(new Set(slugs).size).toBe(slugs.length);

        for (const project of projects) {
            expect(project.id.trim().length)
                .toBeGreaterThan(0);

            expect(project.name.trim().length)
                .toBeGreaterThan(0);

            expect(project.slug).toMatch(
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            );

            expect(getProjectPath(project.slug)).toBe(
                `/projects/${project.slug}`,
            );
        }
    });

    it('defines up to four featured technologies from the full stack', () => {
        for (const project of projects) {
            expect(project.featuredTechnologies.length)
                .toBeGreaterThan(0);

            expect(project.featuredTechnologies.length)
                .toBeLessThanOrEqual(4);

            const technologyNames = project.technologies.map(
                (technology) => technology.name,
            );

            expect(new Set(technologyNames).size).toBe(
                technologyNames.length,
            );

            expect(
                new Set(project.featuredTechnologies).size,
            ).toBe(project.featuredTechnologies.length);

            for (const technology of project.featuredTechnologies) {
                expect(technologyNames).toContain(technology);
            }
        }
    });

    it('uses registered illustrations with accessible descriptions', () => {
        const registeredIllustrations: readonly string[] =
            Object.values(assets.projects);

        for (const project of projects) {
            expect(registeredIllustrations).toContain(
                project.illustration,
            );

            expect(project.illustrationAlt.trim().length)
                .toBeGreaterThan(0);
        }
    });

    it('defines complete project detail content', () => {
        for (const project of projects) {
            expect(project.overview.trim().length)
                .toBeGreaterThan(0);

            expect(project.architecture.description.trim().length)
                .toBeGreaterThan(0);

            expect(project.architecture.components.length)
                .toBeGreaterThan(0);

            expect(project.implementation.length)
                .toBeGreaterThan(0);

            const componentIds =
                project.architecture.components.map(
                    (component) => component.id,
                );

            expect(new Set(componentIds).size).toBe(
                componentIds.length,
            );

            const implementationIds =
                project.implementation.map(
                    (section) => section.id,
                );

            expect(new Set(implementationIds).size).toBe(
                implementationIds.length,
            );

            for (const component of project.architecture.components) {
                expect(component.name.trim().length)
                    .toBeGreaterThan(0);

                expect(component.description.trim().length)
                    .toBeGreaterThan(0);
            }

            for (const section of project.implementation) {
                expect(section.title.trim().length)
                    .toBeGreaterThan(0);

                expect(section.details.length)
                    .toBeGreaterThan(0);
            }

            if (project.architecture.image) {
                expect(project.architecture.image.src.trim().length)
                    .toBeGreaterThan(0);

                expect(project.architecture.image.alt.trim().length)
                    .toBeGreaterThan(0);
            }
        }
    });

    it('uses HTTPS for configured external project links', () => {
        for (const project of projects) {
            const urls = [
                project.githubUrl,
                project.liveUrl,
            ];

            for (const url of urls) {
                if (url) {
                    expect(new URL(url).protocol)
                        .toBe('https:');
                }
            }
        }
    });
});

describe('getProjectLinks', () => {
    it('returns no links when external URLs are unavailable', () => {
        const projectWithoutLinks: Project = {
            ...cloudboardArena,
            githubUrl: undefined,
            liveUrl: undefined,
        };

        expect(getProjectLinks(projectWithoutLinks))
            .toEqual([]);
    });

    it('returns configured links in the correct order', () => {
        const projectWithLinks: Project = {
            ...cloudboardArena,
            githubUrl: 'https://example.com/source',
            liveUrl: 'https://example.com/application',
        };

        expect(getProjectLinks(projectWithLinks)).toEqual([
            {
                kind: 'github',
                label: 'GitHub',
                href: 'https://example.com/source',
            },
            {
                kind: 'live',
                label: 'Live Site',
                href: 'https://example.com/application',
            },
        ]);
    });
});