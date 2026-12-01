import type { ReactElement } from 'react';

import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

export function renderWithRouter(component: ReactElement, initialEntries: string[] = ['/']) {
    return render(<MemoryRouter initialEntries={initialEntries}>{component}</MemoryRouter>);
}
