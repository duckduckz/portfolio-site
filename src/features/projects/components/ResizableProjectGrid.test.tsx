import { render, screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { beforeEach, describe, expect, it } from 'vitest';

import {
    loadLayout,
    MAX_SPLIT,
    MIN_SPLIT,
    PANEL_LAYOUT_STORAGE_KEY,
    saveLayout,
} from '../utils/panelLayout';

import { ResizableProjectGrid } from './ResizableProjectGrid';

function renderGrid() {
    return render(
        <ResizableProjectGrid
            overview={<p>Overview content</p>}
            techStack={<p>Technology content</p>}
            architecture={<p>Architecture content</p>}
            implementation={<p>Implementation content</p>}
        />,
    );
}

describe('ResizableProjectGrid', () => {
    beforeEach(() => {
        localStorage.removeItem(PANEL_LAYOUT_STORAGE_KEY);
    });

    it('renders all four technical panels', () => {
        renderGrid();

        for (const heading of [
            'Project Overview',
            'Tech Stack',
            'System Architecture',
            'Implementation Details',
        ]) {
            expect(
                screen.getByRole('heading', {
                    level: 2,
                    name: heading,
                }),
            ).toBeInTheDocument();
        }
    });

    it('renders the supplied panel content', () => {
        renderGrid();

        expect(screen.getByText('Overview content')).toBeInTheDocument();

        expect(screen.getByText('Technology content')).toBeInTheDocument();

        expect(screen.getByText('Architecture content')).toBeInTheDocument();

        expect(screen.getByText('Implementation content')).toBeInTheDocument();
    });

    it('defines default grid proportions', () => {
        renderGrid();

        const grid = screen.getByTestId('project-panel-grid');

        expect(grid.style.getPropertyValue('--column-split')).toBe('50%');

        expect(grid.style.getPropertyValue('--row-split')).toBe('47%');
    });

    it('provides accessible resize separators', () => {
        renderGrid();

        const columnHandle = screen.getByRole('separator', {
            name: 'Resize project columns',
        });

        expect(columnHandle).toHaveAttribute('aria-orientation', 'vertical');

        expect(columnHandle).toHaveAttribute('aria-valuenow', '50');

        const rowHandle = screen.getByRole('separator', {
            name: 'Resize project rows',
        });

        expect(rowHandle).toHaveAttribute('aria-orientation', 'horizontal');

        expect(rowHandle).toHaveAttribute('aria-valuenow', '47');
    });

    it('resizes columns using the keyboard', async () => {
        const user = userEvent.setup();

        renderGrid();

        const handle = screen.getByRole('separator', {
            name: 'Resize project columns',
        });

        handle.focus();

        await user.keyboard('{ArrowRight}');

        expect(handle).toHaveAttribute('aria-valuenow', '52');

        expect(loadLayout().columnSplit).toBe(52);
    });

    it('resizes rows using the keyboard', async () => {
        const user = userEvent.setup();

        renderGrid();

        const handle = screen.getByRole('separator', {
            name: 'Resize project rows',
        });

        handle.focus();

        await user.keyboard('{ArrowDown}');

        expect(handle).toHaveAttribute('aria-valuenow', '49');

        expect(loadLayout().rowSplit).toBe(49);
    });

    it('supports both dimensions through the center handle', async () => {
        const user = userEvent.setup();

        renderGrid();

        const handle = screen.getByRole('group', {
            name: 'Resize both axes',
        });

        handle.focus();

        await user.keyboard('{ArrowRight}{ArrowDown}');

        expect(loadLayout()).toEqual({
            columnSplit: 52,
            rowSplit: 49,
        });
    });

    it('respects keyboard resize boundaries', async () => {
        const user = userEvent.setup();

        renderGrid();

        const handle = screen.getByRole('separator', {
            name: 'Resize project columns',
        });

        handle.focus();

        await user.keyboard('{End}{ArrowRight}');

        expect(handle).toHaveAttribute('aria-valuenow', String(MAX_SPLIT));

        await user.keyboard('{Home}{ArrowLeft}');

        expect(handle).toHaveAttribute('aria-valuenow', String(MIN_SPLIT));
    });

    it('restores saved proportions', () => {
        saveLayout({
            columnSplit: 60,
            rowSplit: 40,
        });

        renderGrid();

        expect(
            screen.getByRole('separator', {
                name: 'Resize project columns',
            }),
        ).toHaveAttribute('aria-valuenow', '60');

        expect(
            screen.getByRole('separator', {
                name: 'Resize project rows',
            }),
        ).toHaveAttribute('aria-valuenow', '40');
    });

    it('resets both dimensions', async () => {
        const user = userEvent.setup();

        saveLayout({
            columnSplit: 65,
            rowSplit: 35,
        });

        renderGrid();

        await user.click(
            screen.getByRole('button', {
                name: 'Reset layout',
            }),
        );

        expect(loadLayout()).toEqual({
            columnSplit: 50,
            rowSplit: 47,
        });
    });
});
