import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { cloudboardArena } from '@/data/projects/cloudboardArena';

import type { Project } from '@/types/project';

import { ProjectLinks } from './ProjectLinks';

describe('ProjectLinks', () => {
    it('renders no links when URLs are unavailable', () => {
        const project: Project = {
            ...cloudboardArena,
            liveUrl: undefined,
            githubUrl: undefined,
        };

        const { container } = render(<ProjectLinks project={project} />);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders the live website when configured', () => {
        const project: Project = {
            ...cloudboardArena,
            liveUrl: 'https://example.com/application',
            githubUrl: undefined,
        };

        render(<ProjectLinks project={project} />);

        const link = screen.getByRole('link', {
            name: 'Live Website',
        });

        expect(link).toHaveAttribute('href', project.liveUrl);

        expect(link).toHaveAttribute('target', '_blank');

        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('renders github when configured', () => {
        const project: Project = {
            ...cloudboardArena,
            liveUrl: undefined,
            githubUrl: 'https://example.com/source',
        };

        render(<ProjectLinks project={project} />);

        expect(
            screen.getByRole('link', {
                name: 'GitHub',
            }),
        ).toHaveAttribute('href', project.githubUrl);
    });

    it('renders the live website before github', () => {
        const project: Project = {
            ...cloudboardArena,
            liveUrl: 'https://example.com/application',
            githubUrl: 'https://example.com/source',
        };

        render(<ProjectLinks project={project} />);

        const links = screen.getAllByRole('link');

        expect(links.map((link) => link.textContent?.trim())).toEqual(['Live Website', 'GitHub']);
    });
});
