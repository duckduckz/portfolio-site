import { screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { profile } from '@/data/profile';
import { engineeringHighlights } from '@/data/highlights';

import { sectionPaths } from '@/app/routes';

import { assets } from '@/lib/assets';

import { renderWithRouter } from '@/test/renderWithRouter';

import { HomePage } from './HomePage';

import { socialLinks } from '@/data/socialLinks';

describe('HomePage', () => {
    it('renders the home section label', () => {
        renderWithRouter(<HomePage />);

        expect(screen.getByText('01 / HOME')).toBeInTheDocument();
    });

    it('renders the portfolio owner as the main heading', () => {
        renderWithRouter(<HomePage />);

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


    it('renders the name without a decorative cursor', () => {
        renderWithRouter(<HomePage />);

        const heading = screen.getByRole('heading', {
            level: 1,
            name: profile.name,
        });

        expect(heading.textContent?.trim()).toBe(profile.name);
    });

    it('renders all configured professional social links', () => {
        renderWithRouter(<HomePage />);

        const socialList = screen.getByRole('list', {
            name: 'Social links',
        });

        expect(
            within(socialList).getAllByRole('link'),
        ).toHaveLength(socialLinks.length);

        for (const link of socialLinks) {
            expect(
                within(socialList).getByRole('link', {
                    name: link.label,
                }),
            ).toHaveAttribute('href', link.href);
        }
    });

    it('renders the personal introduction', () => {
        renderWithRouter(<HomePage />);

        expect(screen.getByText(profile.introduction)).toBeInTheDocument();
    });

    it('links to the projects section', () => {
        renderWithRouter(<HomePage />);

        expect(
            screen.getByRole('link', {
                name: 'Explore my work',
            }),
        ).toHaveAttribute('href', sectionPaths.projects);
    });

    it('links to the about section', () => {
        renderWithRouter(<HomePage />);

        expect(
            screen.getByRole('link', {
                name: 'About me',
            }),
        ).toHaveAttribute('href', sectionPaths.about);
    });

    it('renders the registered hero illustration', () => {
        renderWithRouter(<HomePage />);

        const illustration = screen.getByRole('img', {
            name: profile.heroIllustrationAlt,
        });

        expect(illustration).toBeInTheDocument();

        expect(illustration).toHaveAttribute('src', assets.illustrations.heroDeveloper);
    });

    it('defines the intrinsic hero illustration dimensions', () => {
        renderWithRouter(<HomePage />);

        const illustration = screen.getByRole('img', {
            name: profile.heroIllustrationAlt,
        });

        expect(illustration).toHaveAttribute('width', String(profile.heroIllustrationWidth));

        expect(illustration).toHaveAttribute('height', String(profile.heroIllustrationHeight));
    });

    it('prioritizes loading the hero illustration', () => {
        renderWithRouter(<HomePage />);

        const illustration = screen.getByRole('img', {
            name: profile.heroIllustrationAlt,
        });

        expect(illustration).toHaveAttribute('fetchpriority', 'high');

        expect(illustration).toHaveAttribute('loading', 'eager');
    });

    it('renders all four engineering highlights', () => {
        renderWithRouter(<HomePage />);

        const highlightsList = screen.getByRole('list', {
            name: 'Engineering highlights',
        });

        const items = within(highlightsList).getAllByRole('listitem');

        expect(items).toHaveLength(4);

        expect(items.map((item) => item.textContent?.trim())).toEqual(
            engineeringHighlights.map((highlight) => highlight.label),
        );
    });
});
