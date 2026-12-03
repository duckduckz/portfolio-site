import { screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { describe, expect, it } from 'vitest';

import { MobileNavigation } from './MobileNavigation';

import { renderWithRouter } from '@/test/renderWithRouter';

describe('MobileNavigation', () => {
    it('starts with the menu closed', () => {
        renderWithRouter(<MobileNavigation />);

        expect(
            screen.getByRole('button', {
                name: 'Open navigation',
            }),
        ).toHaveAttribute('aria-expanded', 'false');

        expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    });

    it('opens the mobile navigation menu', async () => {
        const user = userEvent.setup();

        renderWithRouter(<MobileNavigation />);

        await user.click(
            screen.getByRole('button', {
                name: 'Open navigation',
            }),
        );

        expect(
            screen.getByRole('navigation', {
                name: 'Main navigation',
            }),
        ).toBeInTheDocument();

        expect(screen.getAllByRole('link')).toHaveLength(5);

        expect(
            screen.getByRole('button', {
                name: 'Close navigation',
            }),
        ).toHaveAttribute('aria-expanded', 'true');
    });

    it('closes the menu after choosing a destination', async () => {
        const user = userEvent.setup();

        renderWithRouter(<MobileNavigation />);

        await user.click(
            screen.getByRole('button', {
                name: 'Open navigation',
            }),
        );

        await user.click(
            screen.getByRole('link', {
                name: 'Projects',
            }),
        );

        expect(screen.queryByRole('navigation')).not.toBeInTheDocument();

        expect(
            screen.getByRole('button', {
                name: 'Open navigation',
            }),
        ).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes with escape and restores focus', async () => {
        const user = userEvent.setup();

        renderWithRouter(<MobileNavigation />);

        const toggle = screen.getByRole('button', {
            name: 'Open navigation',
        });

        await user.click(toggle);

        await user.tab();

        await user.keyboard('{Escape}');

        expect(toggle).toHaveFocus();

        expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });
});
