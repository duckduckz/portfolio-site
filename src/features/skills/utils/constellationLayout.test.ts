import { describe, expect, it } from 'vitest';

import {
    centerPosition,
    clampPosition,
    getInitialGroupPositions,
    getRadialNodePositions,
    getResponsiveRadius,
    resolveGroupOverlap,
} from './constellationLayout';

describe('getInitialGroupPositions', () => {
    it('defines all five category positions', () => {
        const positions = getInitialGroupPositions();

        expect(Object.keys(positions)).toHaveLength(5);

        expect(positions).toEqual({
            backend: { x: 25, y: 20 },

            frontend: { x: 75, y: 20 },

            data: { x: 50, y: 50 },

            ai: { x: 25, y: 80 },

            engineering: { x: 75, y: 80 },
        });
    });

    it('returns deterministic positions', () => {
        expect(getInitialGroupPositions()).toEqual(getInitialGroupPositions());
    });
});

describe('clampPosition', () => {
    it('preserves valid positions', () => {
        expect(
            clampPosition(centerPosition, {
                halfWidth: 10,
                halfHeight: 10,
            }),
        ).toEqual(centerPosition);
    });

    it('prevents movement outside the stage', () => {
        expect(
            clampPosition(
                {
                    x: -20,
                    y: 120,
                },
                {
                    halfWidth: 10,
                    halfHeight: 8,
                },
            ),
        ).toEqual({
            x: 10,
            y: 92,
        });
    });

    it('centers a group when its bounds exceed the stage', () => {
        expect(
            clampPosition(
                {
                    x: 20,
                    y: 80,
                },
                {
                    halfWidth: 60,
                    halfHeight: 60,
                },
            ),
        ).toEqual(centerPosition);
    });
});

describe('getResponsiveRadius', () => {
    it('uses a larger radius for larger collections', () => {
        expect(getResponsiveRadius(10).x).toBeGreaterThan(getResponsiveRadius(4).x);
    });
});

describe('getRadialNodePositions', () => {
    it('returns an empty collection for zero nodes', () => {
        expect(getRadialNodePositions(0)).toEqual([]);
    });

    it.each([4, 6, 7, 9, 10])('calculates exactly %i positions', (count) => {
        expect(getRadialNodePositions(count)).toHaveLength(count);
    });

    it('keeps technology positions within the stage', () => {
        for (const position of getRadialNodePositions(10)) {
            expect(position.x).toBeGreaterThan(0);

            expect(position.x).toBeLessThan(100);

            expect(position.y).toBeGreaterThan(0);

            expect(position.y).toBeLessThan(100);
        }
    });

    it('returns deterministic radial positions', () => {
        expect(getRadialNodePositions(10)).toEqual(getRadialNodePositions(10));
    });

    it('distributes nodes evenly around the center', () => {
        const positions = getRadialNodePositions(8);

        const averageX =
            positions.reduce((sum, position) => sum + position.x, 0) / positions.length;

        const averageY =
            positions.reduce((sum, position) => sum + position.y, 0) / positions.length;

        expect(averageX).toBeCloseTo(50);

        expect(averageY).toBeCloseTo(50);
    });
});

describe('resolveGroupOverlap', () => {
    const bounds = {
        halfWidth: 10,
        halfHeight: 8,
    };

    it('preserves an available drop position', () => {
        const position = {
            x: 25,
            y: 25,
        };

        expect(resolveGroupOverlap(position, [centerPosition], bounds, position)).toEqual(position);
    });

    it('moves an overlapping group to a valid position', () => {
        const position = resolveGroupOverlap(centerPosition, [centerPosition], bounds, {
            x: 25,
            y: 20,
        });

        const separated = Math.abs(position.x - 50) >= 22 || Math.abs(position.y - 50) >= 18;

        expect(separated).toBe(true);
    });

    it('uses a bounded fallback when no space remains', () => {
        expect(
            resolveGroupOverlap(
                centerPosition,
                [centerPosition],
                {
                    halfWidth: 50,
                    halfHeight: 50,
                },
                {
                    x: 20,
                    y: 20,
                },
            ),
        ).toEqual(centerPosition);
    });
});
