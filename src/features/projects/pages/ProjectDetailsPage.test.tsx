import { screen, within } from '@testing-library/react';

import { Route, Routes } from 'react-router';

import { describe, expect, it } from 'vitest';

import { routes, sectionPaths } from '@/app/routes';

import { projects } from '@/data/projects';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { getProjectLinks } from '@/lib/projectLinks';

import { renderWithRouter } from '@/test/renderWithRouter';

import { ProjectDetailsPage } from './ProjectDetailsPage';

function renderProjectPage(slug: string) {
    return renderWithRouter(
        <Routes>
            <Route path={routes.projectDetails} element={<ProjectDetailsPage />} />
        </Routes>,
        [`/projects/${slug}`],
    );
}

describe('ProjectDetailsPage', () => {
    it.each(projects)('renders the details for $name', (project) => {
        renderProjectPage(project.slug);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: project.name,
            }),
        ).toBeInTheDocument();
    });

    it('renders the project tagline', () => {
        renderProjectPage('cloudboard-arena');

        expect(screen.getByText(cloudboardArena.tagline)).toBeInTheDocument();
    });

    it('renders all four technical sections', () => {
        renderProjectPage('cloudboard-arena');

        for (const heading of [
            'Project Overview',
            'Tech Stack',
            'System Architecture',
            'Implementation Details',
        ]) {
            expect(
                screen.getByRole('heading', {
                    level: 2,
                    name: heading,
                }),
            ).toBeInTheDocument();
        }
    });

    it('provides a link back to the projects section', () => {
        renderProjectPage('cloudboard-arena');

        expect(
            screen.getByRole('link', {
                name: 'All Projects',
            }),
        ).toHaveAttribute('href', sectionPaths.projects);
    });
    it('renders every technology in the full technology stack', () => {
        renderProjectPage('cloudboard-arena');

        const techStack = screen.getByRole('region', {
            name: /^Tech Stack$/,
        });

        for (const technology of cloudboardArena.technologies) {
            expect(
                within(techStack).getAllByText(technology.name, {
                    exact: true,
                }).length,
            ).toBeGreaterThan(0);
        }
    });

    it('renders only configured external project links', () => {
        renderProjectPage('cloudboard-arena');

        const expectedLinks = getProjectLinks(cloudboardArena);

        for (const label of ['Live Website', 'GitHub']) {
            const expectedLink = expectedLinks.find((link) => link.label === label);

            const renderedLink = screen.queryByRole('link', {
                name: label,
            });

            if (expectedLink) {
                expect(renderedLink).toHaveAttribute('href', expectedLink.href);
            } else {
                expect(renderedLink).not.toBeInTheDocument();
            }
        }
    });

    it('renders not found for an invalid project slug', () => {
        renderProjectPage('invalid-project');

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: 'Page not found.',
            }),
        ).toBeInTheDocument();
    });
});
