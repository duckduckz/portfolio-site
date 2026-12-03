import { screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import App from '@/app/App';

import { profile } from '@/data/profile';

import { renderWithRouter } from '@/test/renderWithRouter';

describe('App', () => {
    it('renders the shared application layout', () => {
        renderWithRouter(<App />);

        expect(screen.getByRole('banner')).toBeInTheDocument();

        expect(screen.getByRole('main')).toBeInTheDocument();

        expect(screen.getByRole('contentinfo')).toBeInTheDocument();

        expect(screen.getAllByRole('main')).toHaveLength(1);
    });

    it('renders the home route', () => {
        renderWithRouter(<App />, ['/']);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: profile.name,
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole('heading', {
                level: 2,
                name: profile.jobTitle,
            }),
        ).toBeInTheDocument();
    });

    it.each([
        ['/projects', 'My Projects.'],
        ['/skills', 'What I Work With.'],
        ['/about', 'A little about me.'],
        ['/contact', 'Contact Me.'],
        ['/projects/cloudboard-arena', 'CloudBoard Arena'],
        ['/projects/craftpattern-ai', 'CraftPattern AI'],
        ['/projects/mtg-rules-assistant', 'MTG Rules Assistant'],
        ['/projects/invariant-guardian', 'Invariant Guardian'],
    ])('renders %s with the expected heading', (path, heading) => {
        renderWithRouter(<App />, [path]);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: heading,
            }),
        ).toBeInTheDocument();
    });

    it.each(['/unknown-route', '/projects/unknown-project'])(
        'renders the not found page for %s',
        (path) => {
            renderWithRouter(<App />, [path]);

            expect(
                screen.getByRole('heading', {
                    level: 1,
                    name: 'Page not found.',
                }),
            ).toBeInTheDocument();

            expect(
                screen.getByRole('link', {
                    name: 'Back to Home',
                }),
            ).toHaveAttribute('href', '/');
        },
    );
});
