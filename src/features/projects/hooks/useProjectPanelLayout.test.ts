import { act, renderHook } from '@testing-library/react';

import { beforeEach, describe, expect, it } from 'vitest';

import {
    DEFAULT_PANEL_LAYOUT,
    loadLayout,
    PANEL_LAYOUT_STORAGE_KEY,
    saveLayout,
} from '../utils/panelLayout';

import { useProjectPanelLayout } from './useProjectPanelLayout';

describe('useProjectPanelLayout', () => {
    beforeEach(() => {
        localStorage.removeItem(PANEL_LAYOUT_STORAGE_KEY);
    });

    it('initializes with default proportions', () => {
        const { result } = renderHook(() => useProjectPanelLayout());

        expect(result.current.layout).toEqual(DEFAULT_PANEL_LAYOUT);

        expect(result.current.isResizing).toBe(false);
    });

    it('restores saved layout preferences', () => {
        const savedLayout = {
            columnSplit: 62,
            rowSplit: 40,
        };

        saveLayout(savedLayout);

        const { result } = renderHook(() => useProjectPanelLayout());

        expect(result.current.layout).toEqual(savedLayout);
    });

    it('resets the layout to its defaults', () => {
        saveLayout({
            columnSplit: 65,
            rowSplit: 35,
        });

        const { result } = renderHook(() => useProjectPanelLayout());

        act(() => {
            result.current.resetLayout();
        });

        expect(result.current.layout).toEqual(DEFAULT_PANEL_LAYOUT);

        expect(loadLayout()).toEqual(DEFAULT_PANEL_LAYOUT);
    });
});
