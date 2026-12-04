import { render, screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { socialLinks } from '@/data/socialLinks';

import { ContactInformation } from './ContactInformation';

describe('ContactInformation', () => {
    it('renders all three configured contact methods', () => {
        render(<ContactInformation />);

        const list = screen.getByRole('list', {
            name: 'Contact methods',
        });

        expect(within(list).getAllByRole('listitem')).toHaveLength(3);

        for (const link of socialLinks) {
            expect(
                within(list).getByRole('link', {
                    name: new RegExp(`^${link.label}`),
                }),
            ).toHaveAttribute('href', link.href);
        }
    });

    it('displays email before github and linkedin', () => {
        render(<ContactInformation />);

        const links = screen.getAllByRole('link');

        const expectedOrder = ['email', 'github', 'linkedin'].map((id) => {
            return socialLinks.find((link) => link.id === id)?.href;
        });

        expect(links.map((link) => link.getAttribute('href'))).toEqual(expectedOrder);
    });

    it('opens the email application without a new browser tab', () => {
        render(<ContactInformation />);

        const email = screen.getByRole('link', {
            name: /^Email/,
        });

        expect(email).toHaveAttribute('href', expect.stringMatching(/^mailto:/));

        expect(email).not.toHaveAttribute('target');
    });

    it.each(['GitHub', 'LinkedIn'])('opens %s safely in another tab', (platform) => {
        render(<ContactInformation />);

        const link = screen.getByRole('link', {
            name: new RegExp(`^${platform}`),
        });

        expect(link).toHaveAttribute('target', '_blank');

        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('displays the email address without the mailto prefix', () => {
        render(<ContactInformation />);

        const email = socialLinks.find((link) => link.id === 'email')!;

        expect(screen.getByText(email.href.replace(/^mailto:/i, ''))).toBeInTheDocument();
    });
});
