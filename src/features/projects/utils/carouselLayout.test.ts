import { describe, expect, it } from 'vitest';

import { getCarouselItemLayout, getRelativeIndex, wrapIndex } from './carouselLayout';

describe('wrapIndex', () => {
    it('wraps the last index to the first', () => {
        expect(wrapIndex(4, 4)).toBe(0);
    });

    it('wraps the first index to the last', () => {
        expect(wrapIndex(-1, 4)).toBe(3);
    });

    it('handles larger offsets', () => {
        expect(wrapIndex(9, 4)).toBe(1);
        expect(wrapIndex(-9, 4)).toBe(3);
    });

    it('handles an empty collection', () => {
        expect(wrapIndex(0, 0)).toBe(0);
    });
});

describe('getRelativeIndex', () => {
    it('places the selected project at the center', () => {
        expect(getRelativeIndex(2, 2, 4)).toBe(0);
    });

    it('calculates positions for four projects', () => {
        const positions = [0, 1, 2, 3].map((index) => getRelativeIndex(index, 0, 4));

        expect(positions).toEqual([0, 1, -2, -1]);
    });

    it('supports additional projects', () => {
        const positions = Array.from({ length: 5 }, (_, index) => getRelativeIndex(index, 0, 5));

        expect(positions).toEqual([0, 1, 2, -2, -1]);
    });
});

describe('getCarouselItemLayout', () => {
    it('makes the active card largest', () => {
        const active = getCarouselItemLayout(0);
        const adjacent = getCarouselItemLayout(1);

        expect(active.scale).toBeGreaterThan(adjacent.scale);

        expect(active.zIndex).toBeGreaterThan(adjacent.zIndex);
    });

    it('rotates cards according to their position', () => {
        expect(getCarouselItemLayout(-1).rotation).toBeLessThan(0);

        expect(getCarouselItemLayout(1).rotation).toBeGreaterThan(0);
    });

    it('hides projects outside the visible orbit', () => {
        expect(getCarouselItemLayout(2).visible).toBe(true);

        expect(getCarouselItemLayout(3).visible).toBe(false);
    });
});
