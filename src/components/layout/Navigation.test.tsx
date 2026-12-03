import { screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { Navigation } from './Navigation';

import { renderWithRouter } from '@/test/renderWithRouter';

describe('Navigation', () => {
    it('renders all five navigation links in order', () => {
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
            '/',
            '/projects',
            '/skills',
            '/about',
            '/contact',
        ]);
    });

    it.each([
        ['/', 'Home'],
        ['/projects', 'Projects'],
        ['/projects/cloudboard-arena', 'Projects'],
        ['/skills', 'Skills'],
        ['/about', 'About'],
        ['/contact', 'Contact'],
    ])('marks the correct navigation link active for %s', (path, label) => {
        renderWithRouter(<Navigation />, [path]);

        const activeLink = screen.getByRole('link', {
            name: label,
        });

        expect(activeLink).toHaveAttribute('aria-current', 'page');

        for (const link of screen.getAllByRole('link')) {
            if (link !== activeLink) {
                expect(link).not.toHaveAttribute('aria-current');
            }
        }
    });
});
