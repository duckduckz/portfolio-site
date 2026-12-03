import type { CSSProperties, MouseEventHandler, PointerEventHandler } from 'react';

import type { SkillCategory } from '@/types/skill';

import type { Position } from '../utils/constellationLayout';

import { SkillCategoryIcon } from './SkillCategoryIcon';

import styles from './SkillConstellation.module.css';

interface SkillGroupProps {
    readonly category: SkillCategory;

    readonly position: Position;

    readonly selected: boolean;

    readonly dragging: boolean;

    readonly hidden: boolean;

    readonly onClick: MouseEventHandler<HTMLButtonElement>;

    readonly onPointerDown: PointerEventHandler<HTMLButtonElement>;

    readonly onPointerMove: PointerEventHandler<HTMLButtonElement>;

    readonly onPointerUp: PointerEventHandler<HTMLButtonElement>;

    readonly onPointerCancel: PointerEventHandler<HTMLButtonElement>;
}

export function SkillGroup({
    category,
    position,
    selected,
    dragging,
    hidden,
    onClick,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
}: SkillGroupProps) {
    const positionStyle = {
        '--group-x': `${position.x}%`,

        '--group-y': `${position.y}%`,
    } as CSSProperties;

    return (
        <button
            type="button"
            hidden={hidden}
            className={styles.group}
            style={positionStyle}
            data-selected={selected}
            data-dragging={dragging}
            aria-expanded={selected}
            aria-label={category.title}
            onClick={onClick}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onLostPointerCapture={onPointerCancel}
        >
            <span className={styles.groupContent}>
                <SkillCategoryIcon icon={category.icon} size={28} />

                <span className={styles.groupTitle}>{category.title}</span>
            </span>
        </button>
    );
}
