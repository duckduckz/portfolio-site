import { describe, expect, it } from 'vitest';

import { getProjectPath } from '@/app/routes';
import { projects } from '@/data/projects';
import { cloudboardArena } from '@/data/projects/cloudboardArena';
import { assets } from '@/lib/assets';
import { getProjectLinks } from '@/lib/projectLinks';

import type { Project } from '@/types/project';
import { historyAssistant } from '@/data/projects/historyAssistant';
import { craftPatternAi } from '@/data/projects/craftPatternAi';
import { mtgRulesAssistant } from '@/data/projects/mtgRulesAssistant';

describe('Portfolio projects', () => {
    it('defines unique project identifiers and valid slugs', () => {
        const ids = projects.map((project) => project.id);

        const slugs = projects.map((project) => project.slug);

        expect(new Set(ids).size).toBe(ids.length);

        expect(new Set(slugs).size).toBe(slugs.length);

        for (const project of projects) {
            expect(project.id.trim().length).toBeGreaterThan(0);

            expect(project.name.trim().length).toBeGreaterThan(0);

            expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

            expect(getProjectPath(project.slug)).toBe(`/projects/${project.slug}`);
        }
    });

    it('includes HistoryAssistant as the second portfolio project', () => {
        expect(projects[1]?.slug).toBe('history-assistant');

        expect(projects).toContain(historyAssistant);
    });

    it('uses version-independent CraftPattern AI descriptions', () => {
        const descriptions = [
            craftPatternAi.tagline,
            craftPatternAi.overview,
            craftPatternAi.architecture.description,
            craftPatternAi.architecture.image?.alt ?? '',
            ...craftPatternAi.architecture.components.map((component) => component.description),
            ...craftPatternAi.implementation.flatMap((section) => section.details),
            ...craftPatternAi.engineeringFocus.map((item) => item.description),
        ];

        const invalidDescriptions = descriptions.filter((description) =>
            /\bV[123]\b|\bplanned\b|in-development|currently in development/i.test(description),
        );

        expect(
            invalidDescriptions,
            'CraftPattern AI descriptions must be version-independent',
        ).toEqual([]);
    });

    it('defines the HistoryAssistant internship information', () => {
        expect(historyAssistant.internship).toEqual({
            organization: 'Televic Healthcare',
            period: 'February – June 2026',
        });

        expect(historyAssistant.status).toBe('completed');
    });

    it('does not expose company project URLs', () => {
        expect(historyAssistant.githubUrl).toBeUndefined();

        expect(historyAssistant.liveUrl).toBeUndefined();

        expect(getProjectLinks(historyAssistant)).toEqual([]);
    });

    it('defines the HistoryAssistant architecture illustration', () => {
        expect(historyAssistant.architecture.image?.src).toBe(
            assets.projectDiagrams.historyAssistant,
        );

        expect(historyAssistant.architecture.image?.alt.trim().length).toBeGreaterThan(0);

        expect(historyAssistant.architecture.status).toBe('design');
    });

    it('defines up to four featured technologies from the full stack', () => {
        for (const project of projects) {
            expect(
                project.featuredTechnologies.length,
                `${project.name} must have at least one featured technology`,
            ).toBeGreaterThan(0);

            expect(
                project.featuredTechnologies.length,
                `${project.name} must have no more than four featured technologies`,
            ).toBeLessThanOrEqual(4);

            const technologyNames = project.technologies.map((technology) => technology.name);

            expect(
                new Set(technologyNames).size,
                `${project.name} contains duplicate technologies`,
            ).toBe(technologyNames.length);

            expect(
                new Set(project.featuredTechnologies).size,
                `${project.name} contains duplicate featured technologies`,
            ).toBe(project.featuredTechnologies.length);

            for (const technology of project.featuredTechnologies) {
                expect(
                    technologyNames,
                    `${project.name}: ${technology} is missing from the full technology stack`,
                ).toContain(technology);
            }
        }
    });

    it('uses registered illustrations with accessible descriptions', () => {
        const registeredIllustrations: readonly string[] = Object.values(assets.projects);

        for (const project of projects) {
            expect(registeredIllustrations).toContain(project.illustration);

            expect(project.illustrationAlt.trim().length).toBeGreaterThan(0);
        }
    });

    it('defines complete project detail content', () => {
        for (const project of projects) {
            expect(project.overview.trim().length).toBeGreaterThan(0);

            expect(project.architecture.description.trim().length).toBeGreaterThan(0);

            expect(project.architecture.components.length).toBeGreaterThan(0);

            expect(project.implementation.length).toBeGreaterThan(0);

            const componentIds = project.architecture.components.map((component) => component.id);

            expect(new Set(componentIds).size).toBe(componentIds.length);

            const implementationIds = project.implementation.map((section) => section.id);

            expect(new Set(implementationIds).size).toBe(implementationIds.length);

            for (const component of project.architecture.components) {
                expect(component.name.trim().length).toBeGreaterThan(0);

                expect(component.description.trim().length).toBeGreaterThan(0);
            }

            for (const section of project.implementation) {
                expect(section.title.trim().length).toBeGreaterThan(0);

                expect(section.details.length).toBeGreaterThan(0);
            }

            if (project.architecture.image) {
                expect(project.architecture.image.src.trim().length).toBeGreaterThan(0);

                expect(project.architecture.image.alt.trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('uses HTTPS for configured external project links', () => {
        for (const project of projects) {
            const urls = [project.githubUrl, project.liveUrl];

            for (const url of urls) {
                if (url) {
                    expect(new URL(url).protocol).toBe('https:');
                }
            }
        }
    });

    it('defines a concise tagline for every project', () => {
        for (const project of projects) {
            expect(project.tagline.trim().length).toBeGreaterThan(0);

            expect(project.tagline.length).toBeLessThanOrEqual(120);

            expect(project.tagline.trim()).toBe(project.tagline);
        }
    });

    it('uses CloudBoard Arena as the initial project', () => {
        expect(projects[0]?.slug).toBe('cloudboard-arena');
    });

    it('defines the complete CraftPattern AI product design', () => {
        expect(craftPatternAi.overview).toContain('computational garment design');

        expect(craftPatternAi.overview).toContain('compiler engineering');

        expect(craftPatternAi.overview).toContain('parametric garment generation');

        expect(craftPatternAi.overview).toContain('bidirectional crochet and knitting conversion');

        expect(craftPatternAi.overview).not.toMatch(/\bV[123]\b/i);
    });

    it('defines the CraftPattern AI repository URL', () => {
        expect(craftPatternAi.githubUrl).toBe('https://github.com/duckduckz/craftpattern-ai');

        expect(craftPatternAi.liveUrl).toBeUndefined();
    });

    it('returns only the github link for CraftPattern AI', () => {
        expect(getProjectLinks(craftPatternAi)).toEqual([
            {
                kind: 'github',

                label: 'GitHub',

                href: 'https://github.com/duckduckz/craftpattern-ai',
            },
        ]);
    });

    it('defines the CraftPattern AI architecture illustration', () => {
        expect(craftPatternAi.architecture.image?.src).toBe(assets.projectDiagrams.craftPatternAi);

        expect(craftPatternAi.architecture.image?.alt.trim().length).toBeGreaterThan(0);

        expect(craftPatternAi.architecture.status).toBe('design');
    });

    it('distinguishes current and planned CraftPattern AI technologies', () => {
        const expectedCurrentTechnologies = [
            'React',
            'C#',
            'ASP.NET Core',
            'PostgreSQL',
            'xUnit',
            'Vitest',
        ];

        for (const name of expectedCurrentTechnologies) {
            expect(craftPatternAi.technologies).toContainEqual(
                expect.objectContaining({
                    name,
                    status: 'reported',
                }),
            );
        }

        const expectedPlannedTechnologies = [
            'Python',
            'FastAPI',
            'Google OR-Tools',
            'pgvector',
            'OpenCV',
            'RAG',
        ];

        for (const name of expectedPlannedTechnologies) {
            expect(craftPatternAi.technologies).toContainEqual(
                expect.objectContaining({
                    name,
                    status: 'planned',
                }),
            );
        }
    });

    it('defines the planned CraftPattern AI domain engines', () => {
        const expectedComponents = [
            'craft-design-ir',
            'craft-pattern-ir',
            'constraint-solver',
            'crochet-engine',
            'knitting-engine',
            'compiler-validator',
        ];

        for (const id of expectedComponents) {
            expect(craftPatternAi.architecture.components).toContainEqual(
                expect.objectContaining({
                    id,
                }),
            );
        }
    });

    it('defines the planned CraftPattern AI engineering modules', () => {
        const expectedSections = [
            'pattern-compiler',
            'crafting-engines',
            'pattern-validation',
            'computational-design',
            'cross-craft-conversion',
            'ai-assistance',
            'offline-synchronization',
        ];

        for (const id of expectedSections) {
            expect(craftPatternAi.implementation).toContainEqual(
                expect.objectContaining({
                    id,
                    status: 'planned',
                }),
            );
        }
    });

    it('defines the CloudBoard Arena repository and live website', () => {
        expect(cloudboardArena.githubUrl).toBe('https://github.com/duckduckz/wuziqi');

        expect(cloudboardArena.liveUrl).toBe('https://cloudboard.yayazhang.be/lobby');
    });

    it('defines the CloudBoard Arena featured technologies', () => {
        expect(cloudboardArena.featuredTechnologies).toEqual([
            'C#',
            'ASP.NET Core',
            'React',
            'SignalR',
        ]);
    });

    it('defines the CloudBoard Arena architecture illustration', () => {
        expect(cloudboardArena.architecture.image?.src).toBe(
            assets.projectDiagrams.cloudboardArena,
        );

        expect(cloudboardArena.architecture.image?.alt).toContain(
            'Conceptual CloudBoard Arena architecture',
        );

        expect(cloudboardArena.architecture.status).toBe('design');
    });

    it('defines the main CloudBoard Arena architecture components', () => {
        const expectedComponents = [
            'frontend',
            'gateway',
            'api',
            'realtime',
            'application',
            'domain',
            'ai-engine',
            'rating-engine',
            'infrastructure',
            'database',
        ];

        for (const id of expectedComponents) {
            expect(cloudboardArena.architecture.components).toContainEqual(
                expect.objectContaining({
                    id,
                }),
            );
        }
    });

    it('defines the main CloudBoard Arena engineering modules', () => {
        const expectedSections = [
            'authentication',
            'game-engine',
            'multiplayer',
            'room-management',
            'matchmaking',
            'ai-opponents',
            'competitive-ranking',
            'guest-access',
            'social',
            'moderation',
            'data-integrity',
            'frontend-engineering',
            'testing',
            'production-release',
        ];

        for (const id of expectedSections) {
            expect(cloudboardArena.implementation).toContainEqual(
                expect.objectContaining({
                    id,
                    status: 'reported',
                }),
            );
        }
    });

    it('identifies heuristic AI in the CloudBoard Arena technology stack', () => {
        expect(cloudboardArena.technologies).toContainEqual({
            name: 'Heuristic AI',
            category: 'ai',
            status: 'reported',
        });
    });

    it('documents CloudBoard Arena guest and competitive gameplay separately', () => {
        const guestAccess = cloudboardArena.implementation.find(
            (section) => section.id === 'guest-access',
        );

        const competitiveRanking = cloudboardArena.implementation.find(
            (section) => section.id === 'competitive-ranking',
        );

        expect(guestAccess).toBeDefined();

        expect(competitiveRanking).toBeDefined();

        expect(guestAccess?.details.join(' ')).toContain('casual games');

        expect(competitiveRanking?.details.join(' ')).toContain('Elo rating');
    });
});

describe('getProjectLinks', () => {
    it('returns no links when external URLs are unavailable', () => {
        const projectWithoutLinks: Project = {
            ...cloudboardArena,
            githubUrl: undefined,
            liveUrl: undefined,
        };

        expect(getProjectLinks(projectWithoutLinks)).toEqual([]);
    });

    it('returns the live website before the github link', () => {
        const projectWithLinks: Project = {
            ...cloudboardArena,
            githubUrl: 'https://example.com/source',
            liveUrl: 'https://example.com/application',
        };

        expect(getProjectLinks(projectWithLinks)).toEqual([
            {
                kind: 'live',
                label: 'Live Website',
                href: 'https://example.com/application',
            },
            {
                kind: 'github',
                label: 'GitHub',
                href: 'https://example.com/source',
            },
        ]);
    });

    it('returns no external links for internship projects', () => {
        expect(getProjectLinks(historyAssistant)).toEqual([]);
    });

    it('prevents internship project links from being rendered accidentally', () => {
        const internshipProject: Project = {
            ...historyAssistant,

            githubUrl: 'https://example.com/source',

            liveUrl: 'https://example.com/application',
        };

        expect(getProjectLinks(internshipProject)).toEqual([]);
    });

    it('returns only the github link when no live URL exists', () => {
        const projectWithGithub: Project = {
            ...cloudboardArena,
            githubUrl: 'https://example.com/source',
            liveUrl: undefined,
        };

        expect(getProjectLinks(projectWithGithub)).toEqual([
            {
                kind: 'github',
                label: 'GitHub',
                href: 'https://example.com/source',
            },
        ]);
    });

    it('returns only the live link when no github URL exists', () => {
        const projectWithLiveUrl: Project = {
            ...cloudboardArena,
            githubUrl: undefined,
            liveUrl: 'https://example.com/application',
        };

        expect(getProjectLinks(projectWithLiveUrl)).toEqual([
            {
                kind: 'live',
                label: 'Live Website',
                href: 'https://example.com/application',
            },
        ]);
    });

    it('defines valid engineering focus items for every project', () => {
        for (const project of projects) {
            expect(
                project.engineeringFocus.length,
                `${project.name} must define engineering focus items`,
            ).toBeGreaterThan(0);

            const ids = project.engineeringFocus.map((item) => item.id);

            expect(new Set(ids).size).toBe(ids.length);

            const implementationIds = project.implementation.map((section) => section.id);

            for (const item of project.engineeringFocus) {
                expect(item.id.trim().length).toBeGreaterThan(0);

                expect(item.title.trim().length).toBeGreaterThan(0);

                expect(item.description.trim().length).toBeGreaterThan(0);

                expect(
                    implementationIds,
                    `${project.name}: invalid implementation reference for ${item.title}`,
                ).toContain(item.implementationId);
            }
        }
    });

    it('uses registered header illustrations when configured', () => {
        const registeredHeaders: readonly string[] = Object.values(assets.projectHeaders);

        for (const project of projects) {
            if (!project.headerIllustration) {
                continue;
            }

            expect(registeredHeaders).toContain(project.headerIllustration.src);

            expect(project.headerIllustration.alt.trim().length).toBeGreaterThan(0);
        }
    });

    // enable this test after configuring individual project urls
    it('does not reuse external URLs across unrelated projects', () => {
        const urls = projects.flatMap((project) =>
            [project.githubUrl, project.liveUrl].filter((url): url is string => Boolean(url)),
        );

        const normalizedUrls = urls.map((url) => new URL(url).href.replace(/\/$/, ''));

        expect(new Set(normalizedUrls).size).toBe(normalizedUrls.length);
    });

    it('identifies MTG Rules Assistant as a completed research project', () => {
        expect(mtgRulesAssistant.status).toBe('completed');

        expect(mtgRulesAssistant.overview).toContain("bachelor's thesis");

        expect(mtgRulesAssistant.overview).toContain('Howest');

        expect(mtgRulesAssistant.overview).toContain('research prototype');
    });

    it('defines the MTG Rules Assistant repository URL', () => {
        expect(mtgRulesAssistant.githubUrl).toBe(
            'https://github.com/duckduckz/mtg-reasoning-assistant',
        );

        expect(mtgRulesAssistant.liveUrl).toBeUndefined();
    });

    it('returns only the github link for MTG Rules Assistant', () => {
        expect(getProjectLinks(mtgRulesAssistant)).toEqual([
            {
                kind: 'github',

                label: 'GitHub',

                href: 'https://github.com/duckduckz/mtg-reasoning-assistant',
            },
        ]);
    });

    it('defines the MTG Rules Assistant architecture illustration', () => {
        expect(mtgRulesAssistant.architecture.image?.src).toBe(
            assets.projectDiagrams.mtgRulesAssistant,
        );

        expect(mtgRulesAssistant.architecture.image?.alt.trim().length).toBeGreaterThan(0);

        expect(mtgRulesAssistant.architecture.status).toBe('design');
    });

    it('defines the main MTG retrieval and generation components', () => {
        const expectedComponents = [
            'ingestion',
            'qa-hints',
            'sparse-retrieval',
            'vector-store',
            'retrieval',
            'authority-selection',
            'generation',
            'model-providers',
            'repair',
            'evidence-gate',
            'evaluation',
        ];

        for (const id of expectedComponents) {
            expect(mtgRulesAssistant.architecture.components).toContainEqual(
                expect.objectContaining({
                    id,
                }),
            );
        }
    });

    it('includes the main MTG research technologies', () => {
        const expectedTechnologies = [
            'Python',
            'FastAPI',
            'Qdrant',
            'RAG',
            'BM25',
            'Reciprocal Rank Fusion',
            'Sentence Transformers',
            'all-MiniLM-L6-v2',
        ];

        const technologyNames = mtgRulesAssistant.technologies.map((technology) => technology.name);

        for (const name of expectedTechnologies) {
            expect(technologyNames).toContain(name);
        }
    });

    it('documents retrieval and generation evaluation separately', () => {
        const evaluation = mtgRulesAssistant.implementation.find(
            (section) => section.id === 'evaluation',
        );

        expect(evaluation).toBeDefined();

        const details = evaluation?.details.join(' ');

        expect(details).toContain('50-question');

        expect(details).toContain('92–96%');

        expect(details).toContain('Answer completeness');

        expect(details).toContain('Timing completeness');
    });

    it('documents the limitations of the MTG research prototype', () => {
        const limitations = mtgRulesAssistant.implementation.find(
            (section) => section.id === 'research-limitations',
        );

        expect(limitations).toBeDefined();

        expect(limitations?.details.join(' ')).toContain('do not guarantee semantic correctness');
    });
});
