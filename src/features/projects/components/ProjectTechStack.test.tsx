import { render, screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { invariantGuardian } from '@/data/projects/invariantGuardian';

import { projects } from '@/data/projects';

import { ProjectTechStack } from './ProjectTechStack';

describe('ProjectTechStack', () => {
    it('renders technology categories instead of status categories', () => {
        render(<ProjectTechStack project={cloudboardArena} />);

        for (const heading of ['Frontend', 'Styling', 'Backend', 'Database', 'DevOps', 'Testing']) {
            expect(
                screen.getByRole('heading', {
                    level: 3,
                    name: heading,
                }),
            ).toBeInTheDocument();
        }

        expect(
            screen.queryByRole('heading', {
                name: 'Reported technologies',
            }),
        ).not.toBeInTheDocument();
    });

    it('renders frontend technologies in the frontend group', () => {
        render(<ProjectTechStack project={cloudboardArena} />);

        const frontend = screen.getByRole('list', {
            name: 'Frontend technologies',
        });

        for (const technology of ['React', 'TypeScript', 'Vite']) {
            expect(
                within(frontend).getByText(technology, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders Tailwind CSS in the styling group', () => {
        render(<ProjectTechStack project={cloudboardArena} />);

        const styling = screen.getByRole('list', {
            name: 'Styling technologies',
        });

        expect(within(styling).getByText('Tailwind CSS')).toBeInTheDocument();
    });

    it('renders SignalR in the backend group', () => {
        render(<ProjectTechStack project={cloudboardArena} />);

        const backend = screen.getByRole('list', {
            name: 'Backend technologies',
        });

        expect(within(backend).getByText('SignalR')).toBeInTheDocument();
    });

    it('renders technologies without status labels', () => {
        render(
            <ProjectTechStack
                project={{
                    ...cloudboardArena,
                    technologies: cloudboardArena.technologies.map((technology) =>
                        technology.name === 'GitHub Actions'
                            ? {
                                  ...technology,
                                  status: 'planned' as const,
                              }
                            : technology,
                    ),
                }}
            />,
        );

        const devOps = screen.getByRole('list', {
            name: 'DevOps technologies',
        });

        const githubActions = within(devOps).getByText('GitHub Actions');

        const technologyItem = githubActions.closest('li');

        expect(technologyItem).not.toBeNull();

        expect(technologyItem).not.toHaveTextContent('Planned');
    });

    it('does not render empty categories', () => {
        render(<ProjectTechStack project={invariantGuardian} />);

        expect(
            screen.queryByRole('heading', {
                level: 3,
                name: 'Frontend',
            }),
        ).not.toBeInTheDocument();

        expect(
            screen.queryByRole('heading', {
                level: 3,
                name: 'Database',
            }),
        ).not.toBeInTheDocument();
    });

    it.each(projects)('renders the complete technology stack for $name', (project) => {
        render(<ProjectTechStack project={project} />);

        for (const technology of project.technologies) {
            expect(
                screen.getByText(technology.name, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });
});
