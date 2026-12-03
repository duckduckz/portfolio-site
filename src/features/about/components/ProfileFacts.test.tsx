import { render, screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { profile } from '@/data/profile';

import { ProfileFacts } from './ProfileFacts';

describe('ProfileFacts', () => {
    it('renders the three profile facts', () => {
        render(<ProfileFacts />);

        expect(screen.getByText('Location')).toBeInTheDocument();

        expect(screen.getByText('Focus')).toBeInTheDocument();

        expect(screen.getByText('Interest')).toBeInTheDocument();
    });

    it('uses the configured profile information', () => {
        render(<ProfileFacts />);

        const location = screen.getByText('Location', {
            selector: 'dt',
        });

        const focus = screen.getByText('Focus', {
            selector: 'dt',
        });

        const interest = screen.getByText('Interest', {
            selector: 'dt',
        });

        expect(within(location.parentElement!).getByText(profile.country)).toBeInTheDocument();

        expect(
            within(focus.parentElement!).getByText(profile.professionalFocus),
        ).toBeInTheDocument();

        expect(
            within(interest.parentElement!).getByText(profile.technicalInterest),
        ).toBeInTheDocument();
    });

    it('uses semantic description list markup', () => {
        const { container } = render(<ProfileFacts />);

        expect(container.querySelector('dl')).toBeInTheDocument();

        expect(container.querySelectorAll('dt')).toHaveLength(3);

        expect(container.querySelectorAll('dd')).toHaveLength(3);
    });
});
