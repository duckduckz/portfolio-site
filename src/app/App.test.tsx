import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '@/app/App';

import { profile } from '@/data/profile';
import { assets } from '@/lib/assets';

describe('App', () => {
    it('renders the portfolio owner name', () => {
        render(<App />);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: profile.name,
            }),
        ).toBeInTheDocument();
    });

    it('renders the complete professional title', () => {
        render(<App />);

        expect(
            screen.getByRole('heading', {
                level: 2,
                name: profile.jobTitle,
            }),
        ).toBeInTheDocument();
    });

    it('renders the homepage introduction', () => {
        render(<App />);

        expect(screen.getByText(profile.introduction)).toBeInTheDocument();
    });

    it('renders the developer illustration with accessible text', () => {
        render(<App />);

        const illustration = screen.getByRole('img', {
            name: profile.heroIllustrationAlt,
        });

        expect(illustration).toBeInTheDocument();

        expect(illustration).toHaveAttribute('src', assets.illustrations.heroDeveloper);
    });

    it('defines intrinsic hero illustration dimensions', () => {
        render(<App />);

        const illustration = screen.getByRole('img', {
            name: profile.heroIllustrationAlt,
        });

        expect(illustration).toHaveAttribute('width', String(profile.heroIllustrationWidth));

        expect(illustration).toHaveAttribute('height', String(profile.heroIllustrationHeight));
    });
});
