import { screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { skillCategories } from '@/data/skills';

import { renderWithRouter } from '@/test/renderWithRouter';

import type { SkillCategory } from '@/types/skill';

import { SkillCategoryRow } from './SkillCategoryRow';

const backend = skillCategories.find((category) => category.id === 'backend')!;

const ai = skillCategories.find((category) => category.id === 'ai')!;

function renderCategory(category: SkillCategory) {
    return renderWithRouter(
        <ul>
            <SkillCategoryRow category={category} />
        </ul>,
    );
}

describe('SkillCategoryRow', () => {
    it('renders the category heading', () => {
        renderCategory(backend);

        expect(
            screen.getByRole('heading', {
                level: 3,
                name: 'Backend Engineering',
            }),
        ).toBeInTheDocument();
    });

    it('renders the featured technologies', () => {
        renderCategory(backend);

        const technologies = screen.getByRole('list', {
            name: 'Backend Engineering technologies',
        });

        const featuredSkills = backend.skills.filter((skill) => skill.featured);

        expect(within(technologies).getAllByRole('listitem')).toHaveLength(featuredSkills.length);

        for (const skill of featuredSkills) {
            expect(within(technologies).getByText(skill.name)).toBeInTheDocument();
        }
    });

    it('does not render unfeatured technologies', () => {
        renderCategory(backend);

        expect(
            screen.queryByText('Java', {
                exact: true,
            }),
        ).not.toBeInTheDocument();
    });

    it('links to relevant project detail pages', () => {
        renderCategory(backend);

        expect(
            screen.getByRole('link', {
                name: 'CloudBoard Arena',
            }),
        ).toHaveAttribute('href', '/projects/cloudboard-arena');

        expect(
            screen.getByRole('link', {
                name: 'HistoryAssistant',
            }),
        ).toHaveAttribute('href', '/projects/history-assistant');
    });

    it('renders related project names without status labels', () => {
        renderCategory(ai);

        for (const name of [
            'HistoryAssistant',
            'MTG Rules Assistant',
            'CraftPattern AI',
            'Invariant Guardian',
        ]) {
            const project = screen.getByRole('link', {
                name,
            });

            expect(project.closest('li')?.textContent).toBe(name);
        }

        expect(screen.queryByText(/\((planned|unconfirmed)\)/i)).not.toBeInTheDocument();
    });

    it('ignores related projects that do not exist', () => {
        const category: SkillCategory = {
            ...backend,

            relatedWork: [
                {
                    kind: 'project',
                    projectSlug: 'unknown-project',
                },
            ],
        };

        renderCategory(category);

        expect(
            screen.queryByRole('list', {
                name: 'Related work',
            }),
        ).not.toBeInTheDocument();
    });
});
