import { screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { getProjectPath } from '@/app/routes';

import { projects } from '@/data/projects';

import { renderWithRouter } from '@/test/renderWithRouter';

import { ProjectDirectory } from './ProjectDirectory';

describe('ProjectDirectory', () => {
    it('provides a direct link to every project', () => {
        renderWithRouter(<ProjectDirectory projects={projects} />);

        const navigation = screen.getByRole('navigation', {
            name: 'All project details',
        });

        expect(within(navigation).getAllByRole('link')).toHaveLength(projects.length);

        for (const project of projects) {
            expect(
                within(navigation).getByRole('link', {
                    name: project.name,
                }),
            ).toHaveAttribute('href', getProjectPath(project.slug));
        }
    });
});
