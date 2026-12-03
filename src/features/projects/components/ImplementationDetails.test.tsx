import { render, screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { describe, expect, it } from 'vitest';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { invariantGuardian } from '@/data/projects/invariantGuardian';

import { ImplementationDetails } from './ImplementationDetails';

describe('ImplementationDetails', () => {
    it('renders every implementation section', () => {
        render(<ImplementationDetails project={cloudboardArena} />);

        for (const section of cloudboardArena.implementation) {
            expect(
                screen.getByText(section.title, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('keeps implementation sections collapsed initially', () => {
        const { container } = render(<ImplementationDetails project={cloudboardArena} />);

        const sections = container.querySelectorAll('details');

        expect(sections).toHaveLength(cloudboardArena.implementation.length);

        for (const section of sections) {
            expect(section).not.toHaveAttribute('open');
        }
    });

    it('expands an implementation section when selected', async () => {
        const user = userEvent.setup();

        render(<ImplementationDetails project={cloudboardArena} />);

        const section = cloudboardArena.implementation[0]!;

        const title = screen.getByText(section.title, {
            exact: true,
        });

        const details = title.closest('details');

        expect(details).not.toBeNull();

        expect(details).not.toHaveAttribute('open');

        await user.click(title);

        expect(details).toHaveAttribute('open');

        for (const detail of section.details) {
            expect(screen.getByText(detail)).toBeVisible();
        }
    });

    it('collapses an expanded implementation section', async () => {
        const user = userEvent.setup();

        render(<ImplementationDetails project={cloudboardArena} />);

        const title = screen.getByText('Authentication and Authorization');

        const details = title.closest('details');

        expect(details).not.toBeNull();

        await user.click(title);

        expect(details).toHaveAttribute('open');

        await user.click(title);

        expect(details).not.toHaveAttribute('open');
    });

    it('allows multiple implementation sections to remain expanded', async () => {
        const user = userEvent.setup();

        render(<ImplementationDetails project={cloudboardArena} />);

        const authentication = screen.getByText('Authentication and Authorization');

        const gameLogic = screen.getByText('Game Logic and State Management');

        await user.click(authentication);

        await user.click(gameLogic);

        expect(authentication.closest('details')).toHaveAttribute('open');

        expect(gameLogic.closest('details')).toHaveAttribute('open');
    });

    it('renders implementation sections without status labels', () => {
        render(
            <ImplementationDetails
                project={{
                    ...invariantGuardian,
                    implementation: invariantGuardian.implementation.map((section) => ({
                        ...section,
                        status: 'planned',
                    })),
                }}
            />,
        );

        for (const section of invariantGuardian.implementation) {
            expect(
                screen.getByText(section.title, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }

        expect(
            screen.queryByText('Planned', {
                exact: true,
            }),
        ).not.toBeInTheDocument();
    });

    it('does not render the old decorative developer illustration', () => {
        const { container } = render(<ImplementationDetails project={cloudboardArena} />);

        expect(container.querySelector('img')).not.toBeInTheDocument();
    });
});
