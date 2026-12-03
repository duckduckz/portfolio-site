import {
    describe,
    expect,
    it,
} from 'vitest';

import { projects } from '@/data/projects';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { invariantGuardian } from '@/data/projects/invariantGuardian';

import {
    getTechnologyGroup,
    groupTechnologies,
} from './technologyGroups';

describe('getTechnologyGroup', () => {
    it('places frontend technologies in the frontend group', () => {
        expect(
            getTechnologyGroup({
                name: 'React',
                category: 'frontend',
                status: 'reported',
            }),
        ).toBe('frontend');
    });

    it('places styling technologies in their own group', () => {
        expect(
            getTechnologyGroup({
                name: 'Tailwind CSS',
                category: 'frontend',
                status: 'reported',
            }),
        ).toBe('styling');
    });

    it('groups real-time technologies with backend technologies', () => {
        expect(
            getTechnologyGroup({
                name: 'SignalR',
                category: 'realtime',
                status: 'reported',
            }),
        ).toBe('backend');
    });

    it('preserves database technologies', () => {
        expect(
            getTechnologyGroup({
                name: 'PostgreSQL',
                category: 'database',
                status: 'reported',
            }),
        ).toBe('database');
    });
});

describe('groupTechnologies', () => {
    it('returns an empty collection when no technologies exist', () => {
        expect(groupTechnologies([])).toEqual([]);
    });