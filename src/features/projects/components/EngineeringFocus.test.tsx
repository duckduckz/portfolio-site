import { render, screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { craftPatternAi } from '@/data/projects/craftPatternAi';

import { invariantGuardian } from '@/data/projects/invariantGuardian';

import { projects } from '@/data/projects';

import { EngineeringFocus } from './EngineeringFocus';

describe('EngineeringFocus', () => {
    it('renders all CloudBoard Arena engineering focus items', () => {
        render(<EngineeringFocus project={cloudboardArena} />);

        const items = screen.getAllByRole('listitem');

        expect(items).toHaveLength(cloudboardArena.engineeringFocus.length);

        for (const item of cloudboardArena.engineeringFocus) {
            expect(
                screen.getByRole('heading', {
                    level: 3,
                    name: item.title,
                }),
            ).toBeInTheDocument();

            expect(screen.getByText(item.description)).toBeInTheDocument();
        }
    });

    it('does not display unnecessary reported status labels', () => {
        render(<EngineeringFocus project={cloudboardArena} />);

        expect(
            screen.queryByText('Reported', {
                exact: true,
            }),
        ).not.toBeInTheDocument();
    });

    it('identifies planned engineering features', () => {
        render(<EngineeringFocus project={invariantGuardian} />);

        const items = screen.getAllByRole('listitem');

        for (const item of items) {
            expect(
                within(item).getByText('Planned', {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('identifies unconfirmed engineering features', () => {
        render(<EngineeringFocus project={craftPatternAi} />);

        expect(
            screen.getAllByText('Unconfirmed', {
                exact: true,
            }).length,
        ).toBeGreaterThan(0);
    });

    it.each(projects)('renders the correct focus items for $name', (project) => {
        render(<EngineeringFocus project={project} />);

        expect(screen.getAllByRole('listitem')).toHaveLength(project.engineeringFocus.length);

        for (const item of project.engineeringFocus) {
            expect(
                screen.getByRole('heading', {
                    level: 3,
                    name: item.title,
                }),
            ).toBeInTheDocument();
        }
    });
});
