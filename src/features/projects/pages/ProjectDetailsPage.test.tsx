import { screen, within } from '@testing-library/react';

import { Route, Routes } from 'react-router';

import { describe, expect, it } from 'vitest';

import { routes, sectionPaths } from '@/app/routes';

import { projects } from '@/data/projects';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { getProjectLinks } from '@/lib/projectLinks';

import { renderWithRouter } from '@/test/renderWithRouter';

import { ProjectDetailsPage } from './ProjectDetailsPage';
import { historyAssistant } from '@/data/projects/historyAssistant';
import { craftPatternAi } from '@/data/projects/craftPatternAi';
import { mtgRulesAssistant } from '@/data/projects/mtgRulesAssistant';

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

    it('renders all five editorial content sections', () => {
        renderProjectPage('cloudboard-arena');

        for (const heading of [
            'Overview',
            'System Architecture',
            'Implementation Details',
            'Tech Stack',
            'Engineering Focus',
        ]) {
            expect(
                screen.getByRole('heading', {
                    level: 2,
                    name: heading,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the numbered primary content sections', () => {
        renderProjectPage('cloudboard-arena');

        const overview = screen.getByRole('heading', {
            level: 2,
            name: 'Overview',
        });

        const architecture = screen.getByRole('heading', {
            level: 2,
            name: 'System Architecture',
        });

        const implementation = screen.getByRole('heading', {
            level: 2,
            name: 'Implementation Details',
        });

        expect(overview).toHaveTextContent('01');

        expect(architecture).toHaveTextContent('02');

        expect(implementation).toHaveTextContent('03');
    });

    it('renders technology information in the sidebar', () => {
        renderProjectPage('cloudboard-arena');

        const sidebar = screen.getByRole('complementary', {
            name: 'Project technical information',
        });

        expect(
            within(sidebar).getByRole('region', {
                name: 'Tech Stack',
            }),
        ).toBeInTheDocument();

        expect(
            within(sidebar).getByRole('region', {
                name: 'Engineering Focus',
            }),
        ).toBeInTheDocument();
    });

    it('renders the complete project overview', () => {
        renderProjectPage('cloudboard-arena');

        const overview = screen.getByRole('region', {
            name: 'Overview',
        });

        expect(within(overview).getByText(cloudboardArena.overview)).toBeInTheDocument();

        expect(within(overview).queryByRole('img')).not.toBeInTheDocument();
    });

    it('renders the complete internship project overview', () => {
        renderProjectPage('history-assistant');

        const overview = screen.getByRole('region', {
            name: 'Overview',
        });

        expect(within(overview).getByText(historyAssistant.overview)).toBeInTheDocument();

        expect(screen.getByText('Televic Healthcare · Internship')).toBeInTheDocument();
    });

    it('renders the complete internship technology stack', () => {
        renderProjectPage('history-assistant');

        const techStack = screen.getByRole('region', {
            name: /^Tech Stack$/,
        });

        for (const technology of historyAssistant.technologies) {
            expect(
                within(techStack).getByText(technology.name, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the internship engineering focus', () => {
        renderProjectPage('history-assistant');

        const focus = screen.getByRole('region', {
            name: 'Engineering Focus',
        });

        expect(within(focus).getAllByRole('listitem')).toHaveLength(
            historyAssistant.engineeringFocus.length,
        );

        for (const item of historyAssistant.engineeringFocus) {
            expect(
                within(focus).getByRole('heading', {
                    level: 3,
                    name: item.title,
                }),
            ).toBeInTheDocument();
        }
    });

    it('does not display external company project links', () => {
        renderProjectPage('history-assistant');

        expect(
            screen.queryByRole('link', {
                name: 'GitHub',
            }),
        ).not.toBeInTheDocument();

        expect(
            screen.queryByRole('link', {
                name: 'Live Website',
            }),
        ).not.toBeInTheDocument();

        expect(
            screen.getByRole('link', {
                name: 'All Projects',
            }),
        ).toHaveAttribute('href', sectionPaths.projects);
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
                within(techStack).getByText(technology.name, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the engineering focus items', () => {
        renderProjectPage('cloudboard-arena');

        const focus = screen.getByRole('region', {
            name: 'Engineering Focus',
        });

        expect(within(focus).getAllByRole('listitem')).toHaveLength(
            cloudboardArena.engineeringFocus.length,
        );

        for (const item of cloudboardArena.engineeringFocus) {
            expect(
                within(focus).getByRole('heading', {
                    level: 3,
                    name: item.title,
                }),
            ).toBeInTheDocument();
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

    it('does not render the old resizable workspace', () => {
        renderProjectPage('cloudboard-arena');

        expect(screen.queryByTestId('project-panel-grid')).not.toBeInTheDocument();

        expect(
            screen.queryByRole('button', {
                name: 'Reset layout',
            }),
        ).not.toBeInTheDocument();

        expect(screen.queryByText('Drag the dividers to resize panels.')).not.toBeInTheDocument();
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

    it('renders the CraftPattern AI overview', () => {
        renderProjectPage('craftpattern-ai');

        const overview = screen.getByRole('region', {
            name: 'Overview',
        });

        expect(within(overview).getByText(craftPatternAi.overview)).toBeInTheDocument();
    });

    it('renders the CraftPattern AI conceptual architecture', () => {
        renderProjectPage('craftpattern-ai');

        const architecture = screen.getByRole('region', {
            name: 'System Architecture',
        });

        const diagram = within(architecture).getByRole('img', {
            name: /Conceptual CraftPattern AI V3 architecture/i,
        });

        expect(diagram).toHaveAttribute('src', craftPatternAi.architecture.image?.src);

        expect(within(architecture).getByText('Conceptual architecture')).toBeInTheDocument();
    });

    it('renders the CraftPattern AI technology stack', () => {
        renderProjectPage('craftpattern-ai');

        const techStack = screen.getByRole('region', {
            name: 'Tech Stack',
        });

        for (const technology of craftPatternAi.technologies) {
            expect(
                within(techStack).getByText(technology.name, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the CraftPattern AI engineering focus', () => {
        renderProjectPage('craftpattern-ai');

        const focus = screen.getByRole('region', {
            name: 'Engineering Focus',
        });

        expect(within(focus).getAllByRole('listitem')).toHaveLength(
            craftPatternAi.engineeringFocus.length,
        );

        for (const item of craftPatternAi.engineeringFocus) {
            expect(
                within(focus).getByRole('heading', {
                    level: 3,
                    name: item.title,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the CraftPattern AI implementation sections', () => {
        renderProjectPage('craftpattern-ai');

        const implementation = screen.getByRole('region', {
            name: 'Implementation Details',
        });

        for (const section of craftPatternAi.implementation) {
            expect(
                within(implementation).getByText(section.title, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the CraftPattern AI github link without a live website link', () => {
        renderProjectPage('craftpattern-ai');

        expect(
            screen.getByRole('link', {
                name: 'GitHub',
            }),
        ).toHaveAttribute('href', 'https://github.com/duckduckz/craftpattern-ai');

        expect(
            screen.queryByRole('link', {
                name: 'Live Website',
            }),
        ).not.toBeInTheDocument();
    });

    it('renders the CloudBoard Arena architecture image', () => {
        renderProjectPage('cloudboard-arena');

        const architecture = screen.getByRole('region', {
            name: 'System Architecture',
        });

        const diagram = within(architecture).getByRole('img', {
            name: /Conceptual CloudBoard Arena architecture/i,
        });

        expect(diagram).toHaveAttribute('src', cloudboardArena.architecture.image?.src);
    });

    it('renders the expanded CloudBoard Arena implementation sections', () => {
        renderProjectPage('cloudboard-arena');

        const implementation = screen.getByRole('region', {
            name: 'Implementation Details',
        });

        const expectedSections = [
            'Concurrent Matchmaking',
            'Heuristic AI Opponents',
            'Elo Rating and Competitive Ranking',
            'Guest Access and Casual Gameplay',
            'Database Integrity and Concurrency',
            'Moderation and Application Security',
        ];

        for (const title of expectedSections) {
            expect(
                within(implementation).getByText(title, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the CloudBoard Arena heuristic AI technology', () => {
        renderProjectPage('cloudboard-arena');

        const techStack = screen.getByRole('region', {
            name: 'Tech Stack',
        });

        const aiTechnologies = within(techStack).getByRole('list', {
            name: 'AI technologies',
        });

        expect(within(aiTechnologies).getByText('Heuristic AI')).toBeInTheDocument();
    });

    it('renders the MTG bachelor thesis overview', () => {
        renderProjectPage('mtg-rules-assistant');

        const overview = screen.getByRole('region', {
            name: 'Overview',
        });

        expect(within(overview).getByText(mtgRulesAssistant.overview)).toBeInTheDocument();
    });

    it('renders the MTG Rules Assistant architecture image', () => {
        renderProjectPage('mtg-rules-assistant');

        const architecture = screen.getByRole('region', {
            name: 'System Architecture',
        });

        const diagram = within(architecture).getByRole('img', {
            name: /Conceptual MTG Rules Assistant architecture/i,
        });

        expect(diagram).toHaveAttribute('src', mtgRulesAssistant.architecture.image?.src);
    });

    it('renders the MTG research implementation sections', () => {
        renderProjectPage('mtg-rules-assistant');

        const implementation = screen.getByRole('region', {
            name: 'Implementation Details',
        });

        for (const section of mtgRulesAssistant.implementation) {
            expect(
                within(implementation).getByText(section.title, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the MTG hybrid retrieval technologies', () => {
        renderProjectPage('mtg-rules-assistant');

        const techStack = screen.getByRole('region', {
            name: 'Tech Stack',
        });

        const aiTechnologies = within(techStack).getByRole('list', {
            name: 'AI technologies',
        });

        for (const name of ['RAG', 'BM25', 'Reciprocal Rank Fusion', 'Sentence Transformers']) {
            expect(
                within(aiTechnologies).getByText(name, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the MTG engineering focus items', () => {
        renderProjectPage('mtg-rules-assistant');

        const focus = screen.getByRole('region', {
            name: 'Engineering Focus',
        });

        expect(within(focus).getAllByRole('listitem')).toHaveLength(
            mtgRulesAssistant.engineeringFocus.length,
        );

        for (const item of mtgRulesAssistant.engineeringFocus) {
            expect(
                within(focus).getByRole('heading', {
                    level: 3,
                    name: item.title,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the MTG github link without a live website link', () => {
        renderProjectPage('mtg-rules-assistant');

        expect(
            screen.getByRole('link', {
                name: 'GitHub',
            }),
        ).toHaveAttribute('href', mtgRulesAssistant.githubUrl);

        expect(
            screen.queryByRole('link', {
                name: 'Live Website',
            }),
        ).not.toBeInTheDocument();
    });
});
