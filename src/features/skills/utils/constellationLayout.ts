import type { SkillCategoryId } from '@/types/skill';

export interface Position {
    readonly x: number;

    readonly y: number;
}

export interface PositionBounds {
    readonly halfWidth: number;

    readonly halfHeight: number;
}

export type GroupPositions = Record<SkillCategoryId, Position>;

export const centerPosition: Position = {
    x: 50,
    y: 50,
};

export function getInitialGroupPositions(): GroupPositions {
    return {
        backend: {
            x: 25,
            y: 20,
        },

        frontend: {
            x: 75,
            y: 20,
        },

        data: {
            x: 50,
            y: 50,
        },

        ai: {
            x: 25,
            y: 80,
        },

        engineering: {
            x: 75,
            y: 80,
        },
    };
}

function clamp(value: number, minimum: number, maximum: number): number {
    return Math.min(Math.max(value, minimum), maximum);
}

export function clampPosition(position: Position, bounds: PositionBounds): Position {
    const halfWidth = clamp(bounds.halfWidth, 0, 50);

    const halfHeight = clamp(bounds.halfHeight, 0, 50);

    return {
        x: clamp(position.x, halfWidth, 100 - halfWidth),

        y: clamp(position.y, halfHeight, 100 - halfHeight),
    };
}

export function getResponsiveRadius(nodeCount: number): Position {
    if (nodeCount <= 4) {
        return {
            x: 31,
            y: 30,
        };
    }

    return {
        x: 37,
        y: 37,
    };
}

export function getRadialNodePositions(nodeCount: number): Position[] {
    if (nodeCount <= 0) {
        return [];
    }

    const radius = getResponsiveRadius(nodeCount);

    return Array.from({ length: nodeCount }, (_, index) => {
        const angle = -Math.PI / 2 + (index * Math.PI * 2) / nodeCount;

        return {
            x: centerPosition.x + Math.cos(angle) * radius.x,

            y: centerPosition.y + Math.sin(angle) * radius.y,
        };
    });
}

function distanceSquared(first: Position, second: Position): number {
    return (first.x - second.x) ** 2 + (first.y - second.y) ** 2;
}

function overlaps(first: Position, second: Position, bounds: PositionBounds): boolean {
    const gap = 2;

    return (
        Math.abs(first.x - second.x) < bounds.halfWidth * 2 + gap &&
        Math.abs(first.y - second.y) < bounds.halfHeight * 2 + gap
    );
}

export function resolveGroupOverlap(
    position: Position,
    otherPositions: readonly Position[],
    bounds: PositionBounds,
    fallback: Position,
): Position {
    const preferred = clampPosition(position, bounds);

    function isAvailable(candidate: Position): boolean {
        return otherPositions.every((other) => !overlaps(candidate, other, bounds));
    }

    if (isAvailable(preferred)) {
        return preferred;
    }

    const candidates: Position[] = [clampPosition(fallback, bounds)];

    // search nearby valid positions on a deterministic grid
    for (let x = 0; x <= 100; x += 5) {
        for (let y = 0; y <= 100; y += 5) {
            candidates.push(clampPosition({ x, y }, bounds));
        }
    }

    const nearestAvailable = candidates
        .filter(isAvailable)
        .sort(
            (first, second) =>
                distanceSquared(first, preferred) - distanceSquared(second, preferred),
        )[0];

    return nearestAvailable ?? clampPosition(fallback, bounds);
}
