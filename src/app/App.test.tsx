import { screen, within } from '@testing-library/react';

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

    it('renders all five portfolio sections together', () => {
        renderWithRouter(<App />);

        const main = screen.getByRole('main');

        for (const name of ['Home', 'Projects', 'Skills', 'About', 'Contact']) {
            expect(
                within(main).getByRole('region', {
                    name,
                }),
            ).toBeInTheDocument();
        }
    });

    it('preserves a single main heading', () => {
        renderWithRouter(<App />);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: profile.name,
            }),
        ).toBeInTheDocument();

        expect(
            screen.getAllByRole('heading', {
                level: 1,
            }),
        ).toHaveLength(1);
    });

    it('renders all portfolio section headings', () => {
        renderWithRouter(<App />);

        for (const heading of [
            'My Projects.',
            'What I Work With.',
            'A little about me.',
            'Contact Me.',
        ]) {
            expect(
                screen.getByRole('heading', {
                    level: 2,
                    name: heading,
                }),
            ).toBeInTheDocument();
        }
    });

    it.each(['/#projects', '/#skills', '/#about', '/#contact'])(
        'renders the complete portfolio at %s',
        (path) => {
            renderWithRouter(<App />, [path]);

            expect(
                screen.getByRole('heading', {
                    level: 1,
                    name: profile.name,
                }),
            ).toBeInTheDocument();

            expect(
                screen.getByRole('heading', {
                    level: 2,
                    name: 'My Projects.',
                }),
            ).toBeInTheDocument();
        },
    );

    it.each(['/projects', '/skills', '/about', '/contact'])(
        'redirects the legacy route %s to the portfolio',
        async (path) => {
            renderWithRouter(<App />, [path]);

            expect(
                await screen.findByRole('heading', {
                    level: 1,
                    name: profile.name,
                }),
            ).toBeInTheDocument();
        },
    );

    it.each([
        ['/projects/cloudboard-arena', 'CloudBoard Arena'],
        ['/projects/craftpattern-ai', 'CraftPattern AI'],
        ['/projects/mtg-rules-assistant', 'MTG Rules Assistant'],
        ['/projects/invariant-guardian', 'Invariant Guardian'],
    ])('renders the independent project detail route %s', (path, heading) => {
        renderWithRouter(<App />, [path]);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: heading,
            }),
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('region', {
                name: 'Home',
            }),
        ).not.toBeInTheDocument();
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

    it.each([
        [
            '/projects/cloudboard-arena',
            'CloudBoard Arena',
        ],
        [
            '/projects/history-assistant',
            'HistoryAssistant',
        ],
        [
            '/projects/craftpattern-ai',
            'CraftPattern AI',
        ],
        [
            '/projects/mtg-rules-assistant',
            'MTG Rules Assistant',
        ],
        [
            '/projects/invariant-guardian',
            'Invariant Guardian',
        ],
    ])('renders the independent project detail route %s', (path, heading) => {
        renderWithRouter(<App />, [path]);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: heading,
            }),
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('region', {
                name: 'Home',
            }),
        ).not.toBeInTheDocument();
    });
});
