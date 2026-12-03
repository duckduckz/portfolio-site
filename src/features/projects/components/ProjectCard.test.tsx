import { screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { describe, expect, it, vi } from 'vitest';

import { cloudboardArena } from '@/data/projects/cloudboardArena';
import { invariantGuardian } from '@/data/projects/invariantGuardian';

import { renderWithRouter } from '@/test/renderWithRouter';

import { ProjectCard } from './ProjectCard';

describe('ProjectCard', () => {
    it('renders the selected project as an internal link', () => {
        renderWithRouter(<ProjectCard project={cloudboardArena} isActive onSelect={vi.fn()} />);

        expect(
            screen.getByRole('link', {
                name: 'Explore project: CloudBoard Arena',
            }),
        ).toHaveAttribute('href', '/projects/cloudboard-arena');
    });

    it('selects an inactive project without navigating', async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();

        renderWithRouter(
            <ProjectCard project={cloudboardArena} isActive={false} onSelect={onSelect} />,
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Select CloudBoard Arena',
            }),
        );

        expect(onSelect).toHaveBeenCalledOnce();

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    it('does not display project status labels', () => {
        renderWithRouter(
            <ProjectCard
                project={{
                    ...invariantGuardian,
                    status: 'planned',
                }}
                isActive={false}
                onSelect={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('button', {
                name: 'Select Invariant Guardian',
            }),
        ).toBeInTheDocument();

        expect(
            screen.queryByText('Planned', {
                exact: true,
            }),
        ).not.toBeInTheDocument();
    });
});
