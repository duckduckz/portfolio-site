import { screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { describe, expect, it } from 'vitest';

import { projects } from '@/data/projects';

import { renderWithRouter } from '@/test/renderWithRouter';

import { ProjectCarousel } from './ProjectCarousel';

describe('ProjectCarousel', () => {
    it('selects CloudBoard Arena initially', () => {
        renderWithRouter(<ProjectCarousel projects={projects} />);

        expect(
            screen.getByRole('link', {
                name: 'Explore project: CloudBoard Arena',
            }),
        ).toBeInTheDocument();
    });

    it('selects the next project', async () => {
        const user = userEvent.setup();

        renderWithRouter(
            <ProjectCarousel projects={projects} />,
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Next project',
            }),
        );

        expect(
            screen.getByRole('link', {
                name: 'Explore project: HistoryAssistant',
            }),
        ).toBeInTheDocument();
    });

    it('wraps to the final project', async () => {
        const user = userEvent.setup();

        renderWithRouter(<ProjectCarousel projects={projects} />);

        await user.click(
            screen.getByRole('button', {
                name: 'Previous project',
            }),
        );

        expect(
            screen.getByRole('link', {
                name: 'Explore project: Invariant Guardian',
            }),
        ).toBeInTheDocument();
    });

    it('selects projects through pagination', async () => {
        const user = userEvent.setup();

        renderWithRouter(<ProjectCarousel projects={projects} />);

        const pagination = screen.getByRole('button', {
            name: 'Show MTG Rules Assistant',
        });

        await user.click(pagination);

        expect(pagination).toHaveAttribute('aria-pressed', 'true');

        expect(
            screen.getByRole('link', {
                name: 'Explore project: MTG Rules Assistant',
            }),
        ).toBeInTheDocument();
    });

    it('supports keyboard selection and maintains focus', async () => {
        const user = userEvent.setup();

        renderWithRouter(
            <ProjectCarousel projects={projects} />,
        );

        screen.getByRole('link', {
            name: 'Explore project: CloudBoard Arena',
        }).focus();

        await user.keyboard('{ArrowRight}');

        expect(
            screen.getByRole('link', {
                name: 'Explore project: HistoryAssistant',
            }),
        ).toHaveFocus();
    });

    it('handles an empty project collection', () => {
        renderWithRouter(<ProjectCarousel projects={[]} />);

        expect(screen.getByText('No projects are available yet.')).toBeInTheDocument();
    });

    it('provides pagination for every registered project', () => {
        renderWithRouter(
            <ProjectCarousel projects={projects} />,
        );

        const paginationButtons = screen.getAllByRole(
            'button',
            {
                name: /^Show /,
            },
        );

        expect(paginationButtons).toHaveLength(
            projects.length,
        );

        for (const project of projects) {
            expect(
                screen.getByRole('button', {
                    name: `Show ${project.name}`,
                }),
            ).toBeInTheDocument();
        }
    });

    it('displays the internship context on the selected project card', async () => {
        const user = userEvent.setup();

        renderWithRouter(
            <ProjectCarousel projects={projects} />,
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Show HistoryAssistant',
            }),
        );

        const projectLink = screen.getByRole('link', {
            name: 'Explore project: HistoryAssistant',
        });

        expect(projectLink).toHaveAttribute(
            'href',
            '/projects/history-assistant',
        );

        expect(projectLink).toHaveTextContent(
            'Televic Healthcare',
        );

        expect(projectLink).toHaveTextContent(
            'Internship',
        );
    });
});
