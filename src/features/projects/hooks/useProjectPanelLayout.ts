import { useRef, useState } from 'react';

import type { KeyboardEvent, PointerEvent } from 'react';

import {
    clampSplit,
    DEFAULT_PANEL_LAYOUT,
    getPointerSplit,
    loadLayout,
    MAX_SPLIT,
    MIN_SPLIT,
    saveLayout,
} from '../utils/panelLayout';

import type { ProjectPanelLayout, ResizeAxis } from '../utils/panelLayout';

interface ResizeSession {
    readonly pointerId: number;
    readonly axis: ResizeAxis;
    readonly startX: number;
    readonly startY: number;
    readonly width: number;
    readonly height: number;
    readonly initialLayout: ProjectPanelLayout;
}

const KEYBOARD_STEP = 2;

const LARGE_KEYBOARD_STEP = 10;

export function useProjectPanelLayout() {
    const [layout, setLayout] = useState<ProjectPanelLayout>(loadLayout);

    const [isResizing, setIsResizing] = useState(false);

    const gridRef = useRef<HTMLDivElement>(null);

    const layoutRef = useRef<ProjectPanelLayout>(layout);

    const sessionRef = useRef<ResizeSession | null>(null);

    function updateLayout(nextLayout: ProjectPanelLayout, persist = false) {
        const normalizedLayout = {
            columnSplit: clampSplit(nextLayout.columnSplit),
            rowSplit: clampSplit(nextLayout.rowSplit),
        };

        layoutRef.current = normalizedLayout;

        setLayout(normalizedLayout);

        if (persist) {
            saveLayout(normalizedLayout);
        }
    }

    function startResize(axis: ResizeAxis, event: PointerEvent<HTMLElement>) {
        if (!event.isPrimary || event.button !== 0 || sessionRef.current) {
            return;
        }

        const grid = gridRef.current;

        if (!grid) {
            return;
        }

        const bounds = grid.getBoundingClientRect();

        if (bounds.width <= 0 || bounds.height <= 0) {
            return;
        }

        event.preventDefault();

        event.currentTarget.focus({
            preventScroll: true,
        });

        event.currentTarget.setPointerCapture(event.pointerId);

        sessionRef.current = {
            pointerId: event.pointerId,
            axis,
            startX: event.clientX,
            startY: event.clientY,
            width: bounds.width,
            height: bounds.height,
            initialLayout: layoutRef.current,
        };

        setIsResizing(true);
    }

    function moveResize(event: PointerEvent<HTMLElement>) {
        const session = sessionRef.current;

        if (!session || session.pointerId !== event.pointerId) {
            return;
        }

        const deltaX = event.clientX - session.startX;

        const deltaY = event.clientY - session.startY;

        const resizeColumns = session.axis === 'column' || session.axis === 'both';

        const resizeRows = session.axis === 'row' || session.axis === 'both';

        updateLayout({
            columnSplit: resizeColumns
                ? getPointerSplit(session.initialLayout.columnSplit, deltaX, session.width)
                : session.initialLayout.columnSplit,

            rowSplit: resizeRows
                ? getPointerSplit(session.initialLayout.rowSplit, deltaY, session.height)
                : session.initialLayout.rowSplit,
        });
    }

    function finishResize(event: PointerEvent<HTMLElement>) {
        const session = sessionRef.current;

        if (!session || session.pointerId !== event.pointerId) {
            return;
        }

        moveResize(event);

        sessionRef.current = null;

        setIsResizing(false);

        saveLayout(layoutRef.current);
    }

    function cancelResize(event: PointerEvent<HTMLElement>) {
        const session = sessionRef.current;

        if (!session || session.pointerId !== event.pointerId) {
            return;
        }

        sessionRef.current = null;

        updateLayout(session.initialLayout);

        setIsResizing(false);
    }

    function resetLayout() {
        sessionRef.current = null;

        setIsResizing(false);

        updateLayout(DEFAULT_PANEL_LAYOUT, true);
    }

    function handleKeyDown(axis: ResizeAxis, event: KeyboardEvent<HTMLElement>) {
        if (sessionRef.current || event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        const step = event.shiftKey ? LARGE_KEYBOARD_STEP : KEYBOARD_STEP;

        const canResizeColumns = axis === 'column' || axis === 'both';

        const canResizeRows = axis === 'row' || axis === 'both';

        let columnSplit = layoutRef.current.columnSplit;

        let rowSplit = layoutRef.current.rowSplit;

        let handled = true;

        switch (event.key) {
            case 'ArrowLeft':
                if (canResizeColumns) {
                    columnSplit -= step;
                } else {
                    handled = false;
                }

                break;

            case 'ArrowRight':
                if (canResizeColumns) {
                    columnSplit += step;
                } else {
                    handled = false;
                }

                break;

            case 'ArrowUp':
                if (canResizeRows) {
                    rowSplit -= step;
                } else {
                    handled = false;
                }

                break;

            case 'ArrowDown':
                if (canResizeRows) {
                    rowSplit += step;
                } else {
                    handled = false;
                }

                break;

            case 'Home':
                if (axis === 'column') {
                    columnSplit = MIN_SPLIT;
                } else if (axis === 'row') {
                    rowSplit = MIN_SPLIT;
                } else {
                    handled = false;
                }

                break;

            case 'End':
                if (axis === 'column') {
                    columnSplit = MAX_SPLIT;
                } else if (axis === 'row') {
                    rowSplit = MAX_SPLIT;
                } else {
                    handled = false;
                }

                break;

            default:
                handled = false;
        }

        if (!handled) {
            return;
        }

        event.preventDefault();

        updateLayout(
            {
                columnSplit,
                rowSplit,
            },
            true,
        );
    }

    return {
        layout,
        gridRef,
        isResizing,
        startResize,
        moveResize,
        finishResize,
        cancelResize,
        handleKeyDown,
        resetLayout,
    };
}
