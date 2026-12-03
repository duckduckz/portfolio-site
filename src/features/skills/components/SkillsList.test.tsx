import { screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { skillCategories } from '@/data/skills';

import { renderWithRouter } from '@/test/renderWithRouter';

import { SkillsList } from './SkillsList';

describe('SkillsList', () => {
    it('renders all five skill categories', () => {
        renderWithRouter(<SkillsList categories={skillCategories} />);

        const list = screen.getByRole('list', {
            name: 'Skill categories',
        });

        const headings = within(list).getAllByRole('heading', {
            level: 3,
        });

        expect(headings).toHaveLength(skillCategories.length);

        for (const category of skillCategories) {
            expect(
                within(list).getByRole('heading', {
                    name: category.title,
                }),
            ).toBeInTheDocument();
        }
    });

    it('preserves the configured category order', () => {
        renderWithRouter(<SkillsList categories={skillCategories} />);

        const headings = screen.getAllByRole('heading', {
            level: 3,
        });

        expect(headings.map((heading) => heading.textContent)).toEqual(
            skillCategories.map((category) => category.title),
        );
    });
});
