import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { profile } from '@/data/profile';

import { interests } from '@/data/interests';

import { assets } from '@/lib/assets';

import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
    it('renders the about section heading', () => {
        render(<AboutPage />);

        expect(
            screen.getByRole('heading', {
                level: 2,
                name: 'A little about me.',
            }),
        ).toBeInTheDocument();
    });

    it('renders the section label', () => {
        render(<AboutPage />);

        expect(screen.getByText('04 / ABOUT')).toBeInTheDocument();
    });

    it('renders the complete personal introduction', () => {
        render(<AboutPage />);

        for (const paragraph of profile.aboutParagraphs) {
            expect(
                screen.getByText(paragraph, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the configured profile facts', () => {
        render(<AboutPage />);

        expect(screen.getByText(profile.country)).toBeInTheDocument();

        expect(screen.getByText(profile.professionalFocus)).toBeInTheDocument();

        expect(screen.getByText(profile.technicalInterest)).toBeInTheDocument();
    });

    it('renders the existing about illustration', () => {
        render(<AboutPage />);

        const illustration = screen.getByRole('img', {
            name: /developer reading beside a lamp/i,
        });

        expect(illustration).toHaveAttribute('src', assets.illustrations.aboutDeveloper);

        expect(illustration).toHaveAttribute('width', '1536');

        expect(illustration).toHaveAttribute('height', '1024');

        expect(illustration).toHaveAttribute('loading', 'lazy');
    });

    it('renders all five personal interests', () => {
        render(<AboutPage />);

        for (const interest of interests) {
            expect(screen.getByText(interest.label)).toBeInTheDocument();
        }
    });

    it('does not introduce another main heading', () => {
        render(<AboutPage />);

        expect(
            screen.queryByRole('heading', {
                level: 1,
            }),
        ).not.toBeInTheDocument();
    });

    it('does not reintroduce education or experience timelines', () => {
        render(<AboutPage />);

        expect(
            screen.queryByRole('heading', {
                name: /education/i,
            }),
        ).not.toBeInTheDocument();

        expect(
            screen.queryByRole('heading', {
                name: /professional experience/i,
            }),
        ).not.toBeInTheDocument();
    });
});
