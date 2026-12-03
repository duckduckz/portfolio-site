import { render, screen, within } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { interests } from '@/data/interests';

import { FocusInterests } from './FocusInterests';

describe('FocusInterests', () => {
    it('renders the focus and interests heading', () => {
        render(<FocusInterests />);

        expect(
            screen.getByRole('heading', {
                level: 3,
                name: 'Focus & Interests.',
            }),
        ).toBeInTheDocument();
    });

    it('renders every configured interest', () => {
        render(<FocusInterests />);

        const list = screen.getByRole('list', {
            name: 'Personal interests',
        });

        expect(within(list).getAllByRole('listitem')).toHaveLength(interests.length);

        for (const interest of interests) {
            expect(
                within(list).getByText(interest.label, {
                    exact: true,
                }),
            ).toBeInTheDocument();
        }
    });

    it('preserves the configured interest order', () => {
        render(<FocusInterests />);

        const items = screen.getAllByRole('listitem');

        expect(items.map((item) => item.textContent)).toEqual(
            interests.map((interest) => interest.label),
        );
    });

    it('does not create unnecessary interactive controls', () => {
        render(<FocusInterests />);

        expect(screen.queryByRole('button')).not.toBeInTheDocument();

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
});
