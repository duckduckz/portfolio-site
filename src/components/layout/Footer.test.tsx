import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { profile } from '@/data/profile';
import { socialLinks } from '@/data/socialLinks';

import { Footer } from './Footer';

describe('Footer', () => {
    it('renders the current year and portfolio owner', () => {
        render(<Footer />);

        const currentYear = new Date().getFullYear();

        expect(screen.getByText(`© ${currentYear} ${profile.name}`)).toBeInTheDocument();
    });

    it('renders all configured social links', () => {
        render(<Footer />);

        expect(screen.getAllByRole('link')).toHaveLength(socialLinks.length);

        for (const link of socialLinks) {
            expect(
                screen.getByRole('link', {
                    name: link.label,
                }),
            ).toHaveAttribute('href', link.href);
        }
    });

    it('opens the github profile safely in another tab', () => {
        render(<Footer />);

        const githubLink = screen.getByRole('link', {
            name: 'GitHub',
        });

        expect(githubLink).toHaveAttribute('target', '_blank');

        expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    });
});
