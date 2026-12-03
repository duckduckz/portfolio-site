import { fireEvent, screen, within } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { describe, expect, it, vi } from 'vitest';

import { skillCategories } from '@/data/skills';

import { renderWithRouter } from '@/test/renderWithRouter';

import { SkillConstellation } from './SkillConstellation';

function renderConstellation() {
    return renderWithRouter(<SkillConstellation categories={skillCategories} />);
}

describe('SkillConstellation', () => {
    it('renders all five categories initially', () => {
        renderConstellation();

        for (const category of skillCategories) {
            expect(
                screen.getByRole('button', {
                    name: category.title,
                }),
            ).toHaveAttribute('aria-expanded', 'false');
        }
    });

    it.each(skillCategories)('expands all technologies for $title', async (category) => {
        const user = userEvent.setup();

        renderConstellation();

        await user.click(
            screen.getByRole('button', {
                name: category.title,
            }),
        );

        const technologies = screen.getByRole('list', {
            name: `${category.title} technologies`,
        });

        expect(within(technologies).getAllByRole('listitem')).toHaveLength(category.skills.length);

        for (const skill of category.skills) {
            expect(
                within(technologies).getByText(skill.name, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('hides other categories when one is expanded', async () => {
        const user = userEvent.setup();

        renderConstellation();

        await user.click(
            screen.getByRole('button', {
                name: 'Backend Engineering',
            }),
        );

        expect(
            screen.queryByRole('button', {
                name: 'AI Engineering',
            }),
        ).not.toBeInTheDocument();

        expect(
            screen.getByRole('button', {
                name: 'Backend Engineering',
            }),
        ).toHaveAttribute('aria-expanded', 'true');
    });

    it('renders related work for the selected category', async () => {
        const user = userEvent.setup();

        renderConstellation();

        await user.click(
            screen.getByRole('button', {
                name: 'AI Engineering',
            }),
        );

        const relatedWork = screen.getByRole('list', {
            name: 'Related work',
        });

        expect(
            within(relatedWork).getByRole('link', {
                name: 'HistoryAssistant',
            }),
        ).toHaveAttribute('href', '/projects/history-assistant');
    });

    it('resets through the reset button', async () => {
        const user = userEvent.setup();

        renderConstellation();

        await user.click(
            screen.getByRole('button', {
                name: 'Backend Engineering',
            }),
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Reset',
            }),
        );

        expect(
            screen.queryByRole('list', {
                name: 'Backend Engineering technologies',
            }),
        ).not.toBeInTheDocument();

        expect(
            screen.getByRole('button', {
                name: 'AI Engineering',
            }),
        ).toBeInTheDocument();
    });

    it('resets when the selected category is clicked again', async () => {
        const user = userEvent.setup();

        renderConstellation();

        const group = screen.getByRole('button', {
            name: 'Backend Engineering',
        });

        await user.click(group);

        expect(group).toHaveAttribute('aria-expanded', 'true');

        await user.click(group);

        expect(group).toHaveAttribute('aria-expanded', 'false');
    });

    it('resets when empty space is clicked', async () => {
        const user = userEvent.setup();

        renderConstellation();

        await user.click(
            screen.getByRole('button', {
                name: 'Frontend Development',
            }),
        );

        await user.click(screen.getByTestId('skill-constellation-stage'));

        expect(
            screen.queryByRole('list', {
                name: 'Frontend Development technologies',
            }),
        ).not.toBeInTheDocument();
    });

    it('supports keyboard selection and Escape', async () => {
        const user = userEvent.setup();

        renderConstellation();

        const group = screen.getByRole('button', {
            name: 'Backend Engineering',
        });

        group.focus();

        await user.keyboard('{Enter}');

        expect(group).toHaveAttribute('aria-expanded', 'true');

        await user.keyboard('{Escape}');

        expect(group).toHaveAttribute('aria-expanded', 'false');

        expect(group).toHaveFocus();
    });

    it('allows the floating animation to be paused', async () => {
        const user = userEvent.setup();

        renderConstellation();

        const pause = screen.getByRole('button', {
            name: 'Pause motion',
        });

        await user.click(pause);

        expect(pause).toHaveAttribute('aria-pressed', 'true');

        expect(screen.getByTestId('skill-constellation-stage')).toHaveAttribute(
            'data-paused',
            'true',
        );
    });

    it('moves a group without expanding it after a drag', () => {
        renderConstellation();

        const stage = screen.getByTestId('skill-constellation-stage');

        const group = screen.getByRole('button', {
            name: 'Backend Engineering',
        });

        vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1000, 500));

        vi.spyOn(group, 'getBoundingClientRect').mockReturnValue(new DOMRect(150, 60, 200, 80));

        fireEvent.pointerDown(group, {
            pointerId: 1,
            button: 0,
            isPrimary: true,
            clientX: 250,
            clientY: 100,
        });

        fireEvent.pointerMove(group, {
            pointerId: 1,
            clientX: 350,
            clientY: 100,
        });

        expect(group).toHaveAttribute('data-dragging', 'true');

        expect(group.style.getPropertyValue('--group-x')).toBe('35%');

        fireEvent.pointerUp(group, {
            pointerId: 1,
            clientX: 350,
            clientY: 100,
        });

        fireEvent.click(group, {
            detail: 1,
        });

        expect(group).toHaveAttribute('data-dragging', 'false');

        expect(group).toHaveAttribute('aria-expanded', 'false');

        expect(group.style.getPropertyValue('--group-x')).toBe('35%');
    });
});
