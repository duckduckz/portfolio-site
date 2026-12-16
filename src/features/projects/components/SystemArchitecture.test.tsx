import { render, screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { describe, expect, it } from 'vitest';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { invariantGuardian } from '@/data/projects/invariantGuardian';

import type { Project } from '@/types/project';

import { SystemArchitecture } from './SystemArchitecture';

import { historyAssistant } from '@/data/projects/historyAssistant';

import { mtgRulesAssistant } from '@/data/projects/mtgRulesAssistant';

describe('SystemArchitecture', () => {
    it('renders the CloudBoard Arena architecture diagram', () => {
        render(<SystemArchitecture project={cloudboardArena} />);

        const diagram = screen.getByRole('img', {
            name: /Conceptual CloudBoard Arena architecture/i,
        });

        expect(diagram).toBeInTheDocument();

        expect(diagram).toHaveAttribute('src', cloudboardArena.architecture.image?.src);

        expect(screen.getByText('Conceptual architecture')).toBeInTheDocument();

        expect(screen.getByText('Architecture notes').closest('details')).not.toHaveAttribute(
            'open',
        );
    });

    it('identifies conceptual architecture', () => {
        render(<SystemArchitecture project={cloudboardArena} />);

        expect(screen.getByText('Conceptual architecture')).toBeInTheDocument();
    });

    it('keeps architecture notes collapsed when a diagram exists', () => {
        render(<SystemArchitecture project={cloudboardArena} />);

        const notes = screen.getByText('Architecture notes');

        expect(notes.closest('details')).not.toHaveAttribute('open');
    });

    it('expands architecture notes when selected', async () => {
        const user = userEvent.setup();

        render(<SystemArchitecture project={cloudboardArena} />);

        const notes = screen.getByText('Architecture notes');

        await user.click(notes);

        expect(notes.closest('details')).toHaveAttribute('open');

        expect(screen.getByText(cloudboardArena.architecture.description)).toBeVisible();
    });

    it('displays architecture notes when no diagram exists', () => {
        render(<SystemArchitecture project={invariantGuardian} />);

        const notes = screen.getByText('Architecture notes');

        expect(notes.closest('details')).toHaveAttribute('open');

        expect(screen.getByText(invariantGuardian.architecture.description)).toBeVisible();

        for (const component of invariantGuardian.architecture.components) {
            expect(
                screen.getByText(component.name, {
                    exact: true,
                }),
            ).toBeVisible();
        }
    });

    it('renders a configured architecture image', () => {
        const project: Project = {
            ...cloudboardArena,

            architecture: {
                ...cloudboardArena.architecture,

                image: {
                    src: '/assets/diagrams/example.svg',

                    alt: 'Example system architecture',
                },
            },
        };

        render(<SystemArchitecture project={project} />);

        expect(
            screen.getByRole('img', {
                name: 'Example system architecture',
            }),
        ).toHaveAttribute('src', project.architecture.image?.src);
    });

    it('identifies verified architecture when configured', () => {
        const project: Project = {
            ...cloudboardArena,

            architecture: {
                ...cloudboardArena.architecture,

                status: 'verified',
            },
        };

        render(<SystemArchitecture project={project} />);

        expect(screen.getByText('Verified architecture')).toBeInTheDocument();
    });

    it('renders the HistoryAssistant conceptual architecture', () => {
        render(<SystemArchitecture project={historyAssistant} />);

        const diagram = screen.getByRole('img', {
            name: /Conceptual analytics architecture/i,
        });

        expect(diagram).toHaveAttribute('src', historyAssistant.architecture.image?.src);

        expect(screen.getByText('Conceptual architecture')).toBeInTheDocument();

        expect(screen.getByText('Architecture notes').closest('details')).not.toHaveAttribute(
            'open',
        );
    });

    it('renders the MTG Rules Assistant conceptual architecture', () => {
        render(<SystemArchitecture project={mtgRulesAssistant} />);

        const diagram = screen.getByRole('img', {
            name: /Conceptual MTG Rules Assistant architecture/i,
        });

        expect(diagram).toBeInTheDocument();

        expect(diagram).toHaveAttribute('src', mtgRulesAssistant.architecture.image?.src);

        expect(screen.getByText('Conceptual architecture')).toBeInTheDocument();

        expect(screen.getByText('Architecture notes').closest('details')).not.toHaveAttribute(
            'open',
        );
    });

    it('expands the MTG architecture notes when selected', async () => {
        const user = userEvent.setup();

        render(<SystemArchitecture project={mtgRulesAssistant} />);

        const notes = screen.getByText('Architecture notes');

        await user.click(notes);

        expect(notes.closest('details')).toHaveAttribute('open');

        expect(screen.getByText(mtgRulesAssistant.architecture.description)).toBeVisible();

        expect(
            screen.getByText('Deterministic Evidence Gate', {
                exact: true,
            }),
        ).toBeVisible();
    });
});
