export interface CarouselItemLayout {
    readonly offset: number;
    readonly distance: number;
    readonly scale: number;
    readonly rotation: number;
    readonly offsetY: number;
    readonly zIndex: number;
    readonly visible: boolean;
}

export function wrapIndex(index: number, itemCount: number): number {
    if (itemCount <= 0) {
        return 0;
    }

    return ((index % itemCount) + itemCount) % itemCount;
}

export function getRelativeIndex(index: number, activeIndex: number, itemCount: number): number {
    if (itemCount <= 0) {
        return 0;
    }

    const relativeIndex = wrapIndex(index - activeIndex, itemCount);

    const midpoint = Math.ceil(itemCount / 2);

    if (relativeIndex >= midpoint) {
        return relativeIndex - itemCount;
    }

    return relativeIndex;
}

export function getCarouselItemLayout(relativeIndex: number): CarouselItemLayout {
    const distance = Math.abs(relativeIndex);

    if (distance === 0) {
        return {
            offset: 0,
            distance: 0,
            scale: 1.08,
            rotation: 0,
            offsetY: 0,
            zIndex: 30,
            visible: true,
        };
    }

    return {
        offset: relativeIndex,
        distance,
        scale: distance === 1 ? 0.88 : 0.76,
        rotation: relativeIndex < 0 ? -Math.min(distance * 5, 10) : Math.min(distance * 5, 10),
        offsetY: distance * 12,
        zIndex: Math.max(1, 20 - distance),
        visible: distance <= 2,
    };
}
