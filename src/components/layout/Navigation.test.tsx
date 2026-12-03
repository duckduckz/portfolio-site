import { screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { Navigation } from './Navigation';

import { renderWithRouter } from '@/test/renderWithRouter';

describe('Navigation', () => {
    it('renders all five section links in order', () => {
        renderWithRouter(<Navigation />);

        const links = screen.getAllByRole('link');

        expect(links.map((link) => link.textContent)).toEqual([
            'Home',
            'Projects',
            'Skills',
            'About',
            'Contact',
        ]);

        expect(links.map((link) => link.getAttribute('href'))).toEqual([
            '/#home',
            '/#projects',
            '/#skills',
            '/#about',
            '/#contact',
        ]);
    });

    it.each([
        ['/', 'Home'],
        ['/#home', 'Home'],
        ['/#projects', 'Projects'],
        ['/#skills', 'Skills'],
        ['/#about', 'About'],
        ['/#contact', 'Contact'],
    ])('marks the correct section active for %s', (path, label) => {
        renderWithRouter(<Navigation />, [path]);

        const activeLink = screen.getByRole('link', {
            name: label,
        });

        expect(activeLink).toHaveAttribute('aria-current', 'location');

        for (const link of screen.getAllByRole('link')) {
            if (link !== activeLink) {
                expect(link).not.toHaveAttribute('aria-current');
            }
        }
    });

    it('keeps projects active on a project detail page', () => {
        renderWithRouter(<Navigation />, ['/projects/cloudboard-arena']);

        expect(
            screen.getByRole('link', {
                name: 'Projects',
            }),
        ).toHaveAttribute('aria-current', 'page');
    });

    it('uses the visible section when scrolling manually', () => {
        renderWithRouter(<Navigation activeSection="skills" />, ['/#home']);

        expect(
            screen.getByRole('link', {
                name: 'Skills',
            }),
        ).toHaveAttribute('aria-current', 'location');

        expect(
            screen.getByRole('link', {
                name: 'Home',
            }),
        ).not.toHaveAttribute('aria-current');
    });

    it('has no active section on an unknown route', () => {
        renderWithRouter(<Navigation />, ['/unknown-route']);

        for (const link of screen.getAllByRole('link')) {
            expect(link).not.toHaveAttribute('aria-current');
        }
    });
});
