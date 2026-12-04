import { render, screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { contactContent, contactEndpoint } from '@/data/contact';

import { socialLinks } from '@/data/socialLinks';

import { assets } from '@/lib/assets';

import { ContactPage } from './ContactPage';

describe('ContactPage', () => {
    it('renders the contact heading at level two', () => {
        render(<ContactPage />);

        expect(
            screen.getByRole('heading', {
                level: 2,
                name: contactContent.title,
            }),
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('heading', {
                level: 1,
            }),
        ).not.toBeInTheDocument();
    });

    it('renders the contact section label and introduction', () => {
        render(<ContactPage />);

        expect(screen.getByText(contactContent.sectionLabel)).toBeInTheDocument();

        expect(screen.getByText(contactContent.introduction)).toBeInTheDocument();
    });

    it('renders the complete contact form', () => {
        render(<ContactPage />);

        const form = screen.getByRole('form', {
            name: 'Contact form',
        });

        for (const name of ['Name', 'Email', 'Message']) {
            expect(
                within(form).getByRole('textbox', {
                    name,
                }),
            ).toBeInTheDocument();
        }

        expect(
            within(form).getByRole('button', {
                name: 'Send Message',
            }),
        ).toBeInTheDocument();
    });

    it('uses the configured contact service availability', () => {
        render(<ContactPage />);

        const submitButton = screen.getByRole('button', {
            name: 'Send Message',
        });

        if (contactEndpoint) {
            expect(submitButton).toBeEnabled();
        } else {
            expect(submitButton).toBeDisabled();
        }
    });

    it('renders every configured contact method', () => {
        render(<ContactPage />);

        const methods = screen.getByRole('list', {
            name: 'Contact methods',
        });

        for (const link of socialLinks) {
            expect(
                within(methods).getByRole('link', {
                    name: new RegExp(`^${link.label}`),
                }),
            ).toHaveAttribute('href', link.href);
        }
    });

    it('renders the existing contact illustration', () => {
        render(<ContactPage />);

        const illustration = screen.getByRole('img', {
            name: /developer wearing glasses beside a laptop/i,
        });

        expect(illustration).toHaveAttribute('src', assets.illustrations.contactDeveloper);

        expect(illustration).toHaveAttribute('width', '1400');

        expect(illustration).toHaveAttribute('height', '933');

        expect(illustration).toHaveAttribute('loading', 'lazy');
    });

    it('does not render a duplicate portfolio footer', () => {
        render(<ContactPage />);

        expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    });
});
