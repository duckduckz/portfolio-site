import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '@/app/App';
import { assets } from '@/lib/assets';

describe('App', () => {
    it('renders the portfolio owner name', () => {
        render(<App />);

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: 'Yaya Zhang',
            }),
        ).toBeInTheDocument();
    });
});

it('renders the developer illustration with accessible text', () => {
    render(<App />);

    const illustration = screen.getByRole('img', {
        name: 'Developer wearing glasses and working on a laptop with two cats',
    });

    expect(illustration).toBeInTheDocument();

    expect(illustration).toHaveAttribute('src', assets.illustrations.heroDeveloper);
});
