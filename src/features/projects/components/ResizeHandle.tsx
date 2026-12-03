import { Move } from 'lucide-react';

import type { KeyboardEvent, PointerEvent } from 'react';

import { MAX_SPLIT, MIN_SPLIT } from '../utils/panelLayout';

import type { ResizeAxis } from '../utils/panelLayout';

import styles from './ResizableProjectGrid.module.css';

interface ResizeHandleProps {
    readonly axis: ResizeAxis;
    readonly value?: number;
    readonly controls?: string;
    readonly instructionsId: string;

    readonly onPointerDown: (axis: ResizeAxis, event: PointerEvent<HTMLElement>) => void;

    readonly onPointerMove: (event: PointerEvent<HTMLElement>) => void;

    readonly onPointerUp: (event: PointerEvent<HTMLElement>) => void;

    readonly onPointerCancel: (event: PointerEvent<HTMLElement>) => void;

    readonly onKeyDown: (axis: ResizeAxis, event: KeyboardEvent<HTMLElement>) => void;
}

export function ResizeHandle({
    axis,
    value,
    controls,
    instructionsId,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onKeyDown,
}: ResizeHandleProps) {
    const interactionProps = {
        tabIndex: 0,

        onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
            onPointerDown(axis, event);
        },

        onPointerMove,

        onPointerUp,

        onPointerCancel,

        onLostPointerCapture: onPointerCancel,

        onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
            onKeyDown(axis, event);
        },
    };

    if (axis === 'both') {
        return (
            <div
                {...interactionProps}
                role="group"
                aria-label="Resize both axes"
                aria-describedby={instructionsId}
                className={styles.centerHandle}
                data-resize-axis="both"
            >
                <span className={styles.centerHandleIcon}>
                    <Move size={18} aria-hidden="true" />
                </span>
            </div>
        );
    }

    const isColumn = axis === 'column';

    const label = isColumn ? 'Resize project columns' : 'Resize project rows';

    const orientation = isColumn ? 'vertical' : 'horizontal';

    const axisClass = isColumn ? styles.columnHandle : styles.rowHandle;

    return (
        <div
            {...interactionProps}
            role="separator"
            aria-label={label}
            aria-orientation={orientation}
            aria-controls={controls}
            aria-describedby={instructionsId}
            aria-valuemin={MIN_SPLIT}
            aria-valuemax={MAX_SPLIT}
            aria-valuenow={Math.round(value ?? 50)}
            aria-valuetext={`${Math.round(value ?? 50)} percent`}
            className={`${styles.resizeHandle} ${axisClass}`}
            data-resize-axis={axis}
        />
    );
}
