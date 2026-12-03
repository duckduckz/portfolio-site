import { describe, expect, it } from 'vitest';

import { projects } from '@/data/projects';

import { findProjectBySlug } from './findProjectBySlug';

describe('findProjectBySlug', () => {
    it('finds CloudBoard Arena by slug', () => {
        const project = findProjectBySlug('cloudboard-arena');

        expect(project?.name).toBe('CloudBoard Arena');
    });

    it('finds every registered project', () => {
        for (const project of projects) {
            expect(findProjectBySlug(project.slug)).toBe(project);
        }
    });

    it('returns undefined for an unknown project', () => {
        expect(findProjectBySlug('unknown-project')).toBeUndefined();
    });

    it('returns undefined for an empty slug', () => {
        expect(findProjectBySlug('')).toBeUndefined();
    });

    it('requires an exact slug match', () => {
        expect(findProjectBySlug('cloudboard')).toBeUndefined();
    });
});
