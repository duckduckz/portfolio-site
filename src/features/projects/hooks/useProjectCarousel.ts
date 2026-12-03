import { useRef, useState } from 'react';

import type { MouseEvent, PointerEvent } from 'react';

import { wrapIndex } from '../utils/carouselLayout';

const DRAG_START_THRESHOLD = 10;
const SWIPE_THRESHOLD = 45;
const MAX_DRAG_OFFSET = 90;

interface CarouselSelection {
    readonly activeIndex: number;
    readonly previousIndex: number;
}

interface DragSession {
    readonly pointerId: number;
    readonly startX: number;
    readonly startY: number;

    direction: 'pending' | 'horizontal' | 'vertical';
}

export function useProjectCarousel(itemCount: number) {
    const [selection, setSelection] = useState<CarouselSelection>({
        activeIndex: 0,
        previousIndex: 0,
    });

    const [dragOffset, setDragOffset] = useState(0);

    const dragSession = useRef<DragSession | null>(null);
    const suppressClick = useRef(false);

    const activeIndex = wrapIndex(selection.activeIndex, itemCount);

    const previousIndex = wrapIndex(selection.previousIndex, itemCount);

    function selectProject(index: number) {
        setSelection((current) => {
            const previous = wrapIndex(current.activeIndex, itemCount);

            const next = wrapIndex(index, itemCount);

            if (previous === next) {
                return current;
            }

            return {
                activeIndex: next,
                previousIndex: previous,
            };
        });
    }

    function moveBy(offset: number) {
        setSelection((current) => {
            const previous = wrapIndex(current.activeIndex, itemCount);

            const next = wrapIndex(previous + offset, itemCount);

            if (previous === next) {
                return current;
            }

            return {
                activeIndex: next,
                previousIndex: previous,
            };
        });
    }

    function goToNext() {
        moveBy(1);
    }

    function goToPrevious() {
        moveBy(-1);
    }

    function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
        if (itemCount <= 1 || !event.isPrimary || event.button !== 0) {
            return;
        }

        suppressClick.current = false;

        dragSession.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            direction: 'pending',
        };

        setDragOffset(0);
    }

    function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
        const session = dragSession.current;

        if (!session || session.pointerId !== event.pointerId) {
            return;
        }

        const deltaX = event.clientX - session.startX;
        const deltaY = event.clientY - session.startY;

        if (session.direction === 'pending') {
            if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < DRAG_START_THRESHOLD) {
                return;
            }

            session.direction = Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical';

            if (session.direction === 'horizontal') {
                suppressClick.current = true;

                event.currentTarget.setPointerCapture(event.pointerId);
            }
        }

        if (session.direction !== 'horizontal') {
            return;
        }

        const nextOffset = Math.max(-MAX_DRAG_OFFSET, Math.min(MAX_DRAG_OFFSET, deltaX * 0.45));

        setDragOffset(nextOffset);
    }

    function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
        const session = dragSession.current;

        if (!session || session.pointerId !== event.pointerId) {
            return;
        }

        const deltaX = event.clientX - session.startX;

        dragSession.current = null;

        setDragOffset(0);

        if (session.direction === 'horizontal' && Math.abs(deltaX) >= SWIPE_THRESHOLD) {
            if (deltaX < 0) {
                goToNext();
            } else {
                goToPrevious();
            }
        }
    }

    function handlePointerCancel(event: PointerEvent<HTMLDivElement>) {
        if (dragSession.current?.pointerId !== event.pointerId) {
            return;
        }

        dragSession.current = null;

        setDragOffset(0);
    }

    function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
        if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();

            suppressClick.current = false;
        }
    }

    return {
        activeIndex,
        previousIndex,
        dragOffset,
        isDragging: dragOffset !== 0,
        selectProject,
        goToNext,
        goToPrevious,
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
        handlePointerCancel,
        handleClickCapture,
    };
}
