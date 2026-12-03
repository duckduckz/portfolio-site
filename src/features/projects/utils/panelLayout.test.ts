import { beforeEach, describe, expect, it } from 'vitest';

import {
    clampSplit,
    DEFAULT_PANEL_LAYOUT,
    getPointerSplit,
    loadLayout,
    MAX_SPLIT,
    MIN_SPLIT,
    normalizeLayout,
    PANEL_LAYOUT_STORAGE_KEY,
    saveLayout,
} from './panelLayout';

describe('clampSplit', () => {
    it('preserves values within the allowed range', () => {
        expect(clampSplit(50)).toBe(50);
    });

    it('enforces the minimum split', () => {
        expect(clampSplit(10)).toBe(MIN_SPLIT);
    });

    it('enforces the maximum split', () => {
        expect(clampSplit(90)).toBe(MAX_SPLIT);
    });
});

describe('getPointerSplit', () => {
    it('converts positive pointer movement into a percentage', () => {
        expect(getPointerSplit(50, 100, 1000)).toBe(60);
    });

    it('converts negative pointer movement into a percentage', () => {
        expect(getPointerSplit(50, -100, 1000)).toBe(40);
    });

    it('respects the maximum boundary', () => {
        expect(getPointerSplit(50, 900, 1000)).toBe(MAX_SPLIT);
    });

    it('respects the minimum boundary', () => {
        expect(getPointerSplit(50, -900, 1000)).toBe(MIN_SPLIT);
    });

    it('preserves the original split for an empty container', () => {
        expect(getPointerSplit(50, 100, 0)).toBe(50);
    });
});

describe('normalizeLayout', () => {
    it('accepts a valid layout', () => {
        expect(
            normalizeLayout({
                columnSplit: 60,
                rowSplit: 40,
            }),
        ).toEqual({
            columnSplit: 60,
            rowSplit: 40,
        });
    });

    it('clamps values outside the allowed range', () => {
        expect(
            normalizeLayout({
                columnSplit: 90,
                rowSplit: 10,
            }),
        ).toEqual({
            columnSplit: MAX_SPLIT,
            rowSplit: MIN_SPLIT,
        });
    });

    it.each([
        null,
        undefined,
        'invalid',
        {},
        {
            columnSplit: '50',
            rowSplit: 47,
        },
        {
            columnSplit: Infinity,
            rowSplit: 47,
        },
        {
            columnSplit: 50,
            rowSplit: NaN,
        },
    ])('uses default proportions for invalid data', (value) => {
        expect(normalizeLayout(value)).toEqual(DEFAULT_PANEL_LAYOUT);
    });
});

describe('project panel layout persistence', () => {
    beforeEach(() => {
        localStorage.removeItem(PANEL_LAYOUT_STORAGE_KEY);
    });

    it('returns default proportions when no saved layout exists', () => {
        expect(loadLayout()).toEqual(DEFAULT_PANEL_LAYOUT);
    });

    it('saves and restores custom proportions', () => {
        const layout = {
            columnSplit: 62,
            rowSplit: 38,
        };

        saveLayout(layout);

        expect(loadLayout()).toEqual(layout);
    });

    it('handles invalid stored JSON', () => {
        localStorage.setItem(PANEL_LAYOUT_STORAGE_KEY, 'invalid-json');

        expect(loadLayout()).toEqual(DEFAULT_PANEL_LAYOUT);
    });

    it('handles an outdated or invalid layout format', () => {
        localStorage.setItem(
            PANEL_LAYOUT_STORAGE_KEY,
            JSON.stringify({
                width: 200,
                height: 400,
            }),
        );

        expect(loadLayout()).toEqual(DEFAULT_PANEL_LAYOUT);
    });
});
