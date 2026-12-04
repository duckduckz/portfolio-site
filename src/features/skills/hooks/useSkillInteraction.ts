import { useRef, useState } from 'react';

import type { MouseEvent, PointerEvent } from 'react';

import type { SkillCategoryId } from '@/types/skill';

import {
    clampPosition,
    getInitialGroupPositions,
    resolveGroupOverlap,
} from '../utils/constellationLayout';

import type { Position, PositionBounds } from '../utils/constellationLayout';

const dragThreshold = 6;

interface DragSession {
    readonly id: SkillCategoryId;

    readonly pointerId: number;

    readonly startX: number;

    readonly startY: number;

    readonly stageWidth: number;

    readonly stageHeight: number;

    readonly origin: Position;

    readonly bounds: PositionBounds;

    readonly element: HTMLButtonElement;

    position: Position;

    moved: boolean;
}

export function useSkillInteraction() {
    const stageRef = useRef<HTMLDivElement>(null);

    const dragSession = useRef<DragSession | null>(null);

    const suppressedClick = useRef<SkillCategoryId | null>(null);

    const [positions, setPositions] = useState(getInitialGroupPositions);

    const [selectedId, setSelectedId] = useState<SkillCategoryId | null>(null);

    const [draggingId, setDraggingId] = useState<SkillCategoryId | null>(null);

    function reset() {
        const session = dragSession.current;

        dragSession.current = null;

        if (session && session.element.hasPointerCapture?.(session.pointerId)) {
            session.element.releasePointerCapture(session.pointerId);
        }

        suppressedClick.current = null;

        setDraggingId(null);

        setSelectedId(null);

        setPositions(getInitialGroupPositions());
    }

    function handleGroupClick(id: SkillCategoryId, event: MouseEvent<HTMLButtonElement>) {
        // prevent the click generated after a completed drag
        if (event.detail !== 0 && suppressedClick.current === id) {
            suppressedClick.current = null;

            return;
        }

        suppressedClick.current = null;

        if (selectedId === id) {
            reset();

            return;
        }

        setSelectedId(id);
    }

    function handlePointerDown(id: SkillCategoryId, event: PointerEvent<HTMLButtonElement>) {
        if (event.button !== 0 || event.isPrimary === false || dragSession.current) {
            return;
        }

        suppressedClick.current = null;

        if (selectedId !== null) {
            return;
        }

        const stage = stageRef.current;

        if (!stage) {
            return;
        }

        const stageRect = stage.getBoundingClientRect();

        const groupRect = event.currentTarget.getBoundingClientRect();

        if (stageRect.width <= 0 || stageRect.height <= 0) {
            return;
        }

        const origin: Position = {
            x: ((groupRect.left + groupRect.width / 2 - stageRect.left) / stageRect.width) * 100,

            y: ((groupRect.top + groupRect.height / 2 - stageRect.top) / stageRect.height) * 100,
        };

        dragSession.current = {
            id,

            pointerId: event.pointerId,

            startX: event.clientX,

            startY: event.clientY,

            stageWidth: stageRect.width,

            stageHeight: stageRect.height,

            origin,

            position: origin,

            bounds: {
                halfWidth: (groupRect.width / stageRect.width) * 50,

                halfHeight: (groupRect.height / stageRect.height) * 50,
            },

            element: event.currentTarget,

            moved: false,
        };

        // keep receiving pointer events outside the group
        event.currentTarget.setPointerCapture?.(event.pointerId);
    }

    function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
        const session = dragSession.current;

        if (!session || session.pointerId !== event.pointerId) {
            return;
        }

        const deltaX = event.clientX - session.startX;

        const deltaY = event.clientY - session.startY;

        if (!session.moved) {
            const movement = Math.hypot(deltaX, deltaY);

            if (movement < dragThreshold) {
                return;
            }

            session.moved = true;

            setDraggingId(session.id);
        }

        const position = clampPosition(
            {
                x: session.origin.x + (deltaX / session.stageWidth) * 100,

                y: session.origin.y + (deltaY / session.stageHeight) * 100,
            },
            session.bounds,
        );

        session.position = position;

        const id = session.id;

        setPositions((previous) => ({
            ...previous,
            [id]: position,
        }));
    }

    function finishDrag(event: PointerEvent<HTMLButtonElement>, cancelled: boolean) {
        const session = dragSession.current;

        if (!session || session.pointerId !== event.pointerId) {
            return;
        }

        dragSession.current = null;

        setDraggingId(null);

        const { id, moved, origin, position, bounds } = session;

        if (moved) {
            suppressedClick.current = id;

            setPositions((previous) => {
                if (cancelled) {
                    return {
                        ...previous,
                        [id]: origin,
                    };
                }

                const otherPositions = Object.entries(previous)
                    .filter(([otherId]) => otherId !== id)
                    .map(([, otherPosition]) => otherPosition);

                return {
                    ...previous,

                    [id]: resolveGroupOverlap(position, otherPositions, bounds, origin),
                };
            });
        }

        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    }

    function handlePointerUp(event: PointerEvent<HTMLButtonElement>) {
        finishDrag(event, false);
    }

    function handlePointerCancel(event: PointerEvent<HTMLButtonElement>) {
        finishDrag(event, true);
    }

    return {
        stageRef,

        positions,

        selectedId,

        draggingId,

        reset,

        handleGroupClick,

        handlePointerDown,

        handlePointerMove,

        handlePointerUp,

        handlePointerCancel,
    };
}
