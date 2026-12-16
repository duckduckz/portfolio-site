import { describe, expect, it } from 'vitest';

import { projects } from '@/data/projects';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { invariantGuardian } from '@/data/projects/invariantGuardian';

import type { ProjectTechnology } from '@/types/project';

import { getTechnologyGroup, groupTechnologies } from './technologyGroups';

describe('groupTechnologies', () => {
    it('returns an empty collection when no technologies exist', () => {
        expect(groupTechnologies([])).toEqual([]);
    });

    it('groups frontend technologies together', () => {
        const groups = groupTechnologies(cloudboardArena.technologies);

        const frontend = groups.find((group) => group.id === 'frontend');

        expect(frontend?.technologies.map((technology) => technology.name)).toEqual([
            'React',
            'TypeScript',
            'Vite',
            'TanStack Query',
            'Zustand',
            'React Router',
            'React Hook Form',
            'Zod',
            'Axios',
        ]);
    });

    it('places styling technologies in a separate group', () => {
        const groups = groupTechnologies(cloudboardArena.technologies);

        const styling = groups.find((group) => group.id === 'styling');

        expect(styling?.label).toBe('Styling');

        expect(styling?.technologies.map((technology) => technology.name)).toEqual([
            'Tailwind CSS',
        ]);
    });

    it('groups real-time technologies with backend technologies', () => {
        const groups = groupTechnologies(cloudboardArena.technologies);

        const backend = groups.find((group) => group.id === 'backend');

        expect(backend?.technologies.map((technology) => technology.name)).toEqual([
            'C#',
            '.NET 10',
            'ASP.NET Core',
            'ASP.NET Core Identity',
            'Entity Framework Core',
            'REST API',
            'JWT',
            'SignalR',
        ]);
    });

    it('preserves the original technology status', () => {
        const originalTechnology = cloudboardArena.technologies.find(
            (technology) => technology.name === 'GitHub Actions',
        );

        const groups = groupTechnologies(cloudboardArena.technologies);

        const devOps = groups.find((group) => group.id === 'infrastructure');

        const githubActions = devOps?.technologies.find(
            (technology) => technology.name === 'GitHub Actions',
        );

        expect(originalTechnology).toBeDefined();

        expect(githubActions).toBeDefined();

        expect(githubActions?.status).toBe(originalTechnology?.status);
    });

    it('returns groups in a consistent display order', () => {
        const groups = groupTechnologies(cloudboardArena.technologies);

        expect(groups.map((group) => group.id)).toEqual([
            'frontend',
            'styling',
            'backend',
            'database',
            'ai',
            'infrastructure',
            'testing',
        ]);
    });

    it('does not render empty technology groups', () => {
        const groups = groupTechnologies(invariantGuardian.technologies);

        expect(groups.some((group) => group.id === 'frontend')).toBe(false);

        expect(groups.some((group) => group.id === 'database')).toBe(false);

        expect(groups.every((group) => group.technologies.length > 0)).toBe(true);
    });

    it.each(projects)('preserves every technology for $name', (project) => {
        const groups = groupTechnologies(project.technologies);

        const groupedTechnologies = groups.flatMap((group) => group.technologies);

        expect(groupedTechnologies).toHaveLength(project.technologies.length);

        expect(groupedTechnologies).toEqual(expect.arrayContaining([...project.technologies]));
    });

    it('does not modify the original technology collection', () => {
        const originalTechnologies = cloudboardArena.technologies.map((technology) => ({
            ...technology,
        }));

        groupTechnologies(cloudboardArena.technologies);

        expect(cloudboardArena.technologies).toEqual(originalTechnologies);
    });
});

describe('getTechnologyGroup', () => {
    it('maps real-time technologies to the backend group', () => {
        const technology: ProjectTechnology = {
            name: 'SignalR',
            category: 'realtime',
            status: 'reported',
        };

        expect(getTechnologyGroup(technology)).toBe('backend');
    });

    it('maps frontend styling technologies to the styling group', () => {
        const technology: ProjectTechnology = {
            name: 'Tailwind CSS',
            category: 'frontend',
            status: 'reported',
        };

        expect(getTechnologyGroup(technology)).toBe('styling');
    });

    it('preserves ordinary technology categories', () => {
        const technology: ProjectTechnology = {
            name: 'PostgreSQL',
            category: 'database',
            status: 'reported',
        };

        expect(getTechnologyGroup(technology)).toBe('database');
    });
});
