import { screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { describe, expect, it } from 'vitest';

import { assets } from '@/lib/assets';

import { renderWithRouter } from '@/test/renderWithRouter';

import { SkillsPage } from './SkillsPage';

describe('SkillsPage', () => {
    it('renders the skills heading at level two', () => {
        renderWithRouter(<SkillsPage />);

        expect(
            screen.getByRole('heading', {
                level: 2,
                name: 'What I Work With.',
            }),
        ).toBeInTheDocument();
    });

    it('uses the regular skills list by default', () => {
        renderWithRouter(<SkillsPage />);

        expect(
            screen.getByRole('list', {
                name: 'Skill categories',
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole('button', {
                name: 'List',
            }),
        ).toHaveAttribute('aria-pressed', 'true');
    });

    it('renders the existing skills illustration', () => {
        renderWithRouter(<SkillsPage />);

        const illustration = screen.getByRole('img', {
            name: /carrying books with a black cat/i,
        });

        expect(illustration).toHaveAttribute('src', assets.illustrations.skillsDeveloper);

        expect(illustration).toHaveAttribute('width', '1000');

        expect(illustration).toHaveAttribute('height', '690');
    });

    it('switches to the interactive constellation', async () => {
        const user = userEvent.setup();

        renderWithRouter(<SkillsPage />);

        await user.click(
            screen.getByRole('button', {
                name: 'Constellation',
            }),
        );

        expect(
            screen.getByRole('button', {
                name: 'Backend Engineering',
            }),
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('list', {
                name: 'Skill categories',
            }),
        ).not.toBeInTheDocument();
    });

    it('returns to the regular skills list', async () => {
        const user = userEvent.setup();

        renderWithRouter(<SkillsPage />);

        await user.click(
            screen.getByRole('button', {
                name: 'Constellation',
            }),
        );

        await user.click(
            screen.getByRole('button', {
                name: 'List',
            }),
        );

        expect(
            screen.getByRole('list', {
                name: 'Skill categories',
            }),
        ).toBeInTheDocument();
    });
});
