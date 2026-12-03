import { screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { sectionPaths } from '@/app/routes';

import { assets } from '@/lib/assets';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import { craftPatternAi } from '@/data/projects/craftPatternAi';

import { renderWithRouter } from '@/test/renderWithRouter';

import type { Project } from '@/types/project';

import { ProjectHeader } from './ProjectHeader';

describe('ProjectHeader', () => {
    it('renders the project name and tagline', () => {
        renderWithRouter(<ProjectHeader project={cloudboardArena} />);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: cloudboardArena.name,
            }),
        ).toBeInTheDocument();

        expect(screen.getByText(cloudboardArena.tagline)).toBeInTheDocument();
    });

    it('renders the project development status', () => {
        renderWithRouter(<ProjectHeader project={cloudboardArena} />);

        expect(screen.getByText('In development')).toBeInTheDocument();
    });

    it('links back to the continuous projects section', () => {
        renderWithRouter(<ProjectHeader project={cloudboardArena} />);

        expect(
            screen.getByRole('link', {
                name: 'All Projects',
            }),
        ).toHaveAttribute('href', sectionPaths.projects);
    });

    it('renders dedicated header artwork when configured', () => {
        const project: Project = {
            ...cloudboardArena,

            headerIllustration: {
                src: '/assets/projects/example-hero.webp',

                alt: 'Sleeping cat beside a Gomoku board',
            },
        };

        renderWithRouter(<ProjectHeader project={project} />);

        expect(
            screen.getByRole('img', {
                name: 'Sleeping cat beside a Gomoku board',
            }),
        ).toHaveAttribute('src', project.headerIllustration?.src);
    });

    it('uses the original project illustration as a fallback', () => {
        const project: Project = {
            ...craftPatternAi,

            headerIllustration: undefined,
        };

        renderWithRouter(<ProjectHeader project={project} />);

        expect(
            screen.getByRole('img', {
                name: project.illustrationAlt,
            }),
        ).toHaveAttribute('src', project.illustration);
    });

    it('does not render the old mountain decoration', () => {
        const { container } = renderWithRouter(<ProjectHeader project={cloudboardArena} />);

        const mountain = Array.from(container.querySelectorAll('img')).find(
            (image) => image.getAttribute('src') === assets.decorations.mountainLandscape,
        );

        expect(mountain).toBeUndefined();
    });

    it('renders only configured external links', () => {
        const project: Project = {
            ...cloudboardArena,

            liveUrl: 'https://example.com/application',

            githubUrl: undefined,
        };

        renderWithRouter(<ProjectHeader project={project} />);

        expect(
            screen.getByRole('link', {
                name: 'Live Website',
            }),
        ).toHaveAttribute('href', project.liveUrl);

        expect(
            screen.queryByRole('link', {
                name: 'GitHub',
            }),
        ).not.toBeInTheDocument();
    });
});
