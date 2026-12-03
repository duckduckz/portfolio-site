import { useState } from 'react';

import { RotateCcw } from 'lucide-react';

import type { SkillCategory } from '@/types/skill';

import { useSkillInteraction } from '../hooks/useSkillInteraction';

import { centerPosition, getRadialNodePositions } from '../utils/constellationLayout';

import { SkillGroup } from './SkillGroup';

import { SkillNode } from './SkillNode';

import { RelatedProjects } from './RelatedProjects';

import styles from './SkillConstellation.module.css';

interface SkillConstellationProps {
    readonly categories: readonly SkillCategory[];
}

export function SkillConstellation({ categories }: SkillConstellationProps) {
    const {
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
    } = useSkillInteraction();

    const [motionPaused, setMotionPaused] = useState(false);

    const selectedCategory = categories.find((category) => category.id === selectedId);

    const nodePositions = getRadialNodePositions(selectedCategory?.skills.length ?? 0);

    return (
        <div
            className={styles.constellation}
            onKeyDown={(event) => {
                if (event.key === 'Escape') {
                    event.preventDefault();

                    stageRef.current
                        ?.querySelector<HTMLButtonElement>('[data-selected="true"]')
                        ?.focus({
                            preventScroll: true,
                        });

                    reset();
                }
            }}
        >
            <div className={styles.toolbar}>
                <p className={styles.instructions}>Drag to explore · Select to expand</p>

                <div className={styles.controls}>
                    <button
                        type="button"
                        className={styles.textButton}
                        aria-pressed={motionPaused}
                        onClick={() => {
                            setMotionPaused((previous) => !previous);
                        }}
                    >
                        Pause motion
                    </button>

                    <button type="button" className={styles.textButton} onClick={reset}>
                        <RotateCcw size={16} aria-hidden="true" />
                        Reset
                    </button>
                </div>
            </div>

            <div
                ref={stageRef}
                className={styles.stage}
                data-testid="skill-constellation-stage"
                data-expanded={Boolean(selectedCategory)}
                data-paused={motionPaused}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        reset();
                    }
                }}
            >
                <div className={styles.orbit} aria-hidden="true" />

                {selectedCategory && (
                    <svg
                        className={styles.connections}
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        focusable="false"
                    >
                        {nodePositions.map((position, index) => (
                            <line
                                key={selectedCategory.skills[index]!.id}
                                x1={centerPosition.x}
                                y1={centerPosition.y}
                                x2={position.x}
                                y2={position.y}
                                vectorEffect="non-scaling-stroke"
                            />
                        ))}
                    </svg>
                )}

                {categories.map((category) => {
                    const isSelected = selectedId === category.id;

                    return (
                        <SkillGroup
                            key={category.id}
                            category={category}
                            selected={isSelected}
                            dragging={draggingId === category.id}
                            hidden={Boolean(selectedCategory) && !isSelected}
                            position={isSelected ? centerPosition : positions[category.id]}
                            onClick={(event) => {
                                handleGroupClick(category.id, event);
                            }}
                            onPointerDown={(event) => {
                                handlePointerDown(category.id, event);
                            }}
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerUp}
                            onPointerCancel={handlePointerCancel}
                        />
                    );
                })}

                {selectedCategory && (
                    <ul
                        className={styles.nodes}
                        aria-label={`${selectedCategory.title} technologies`}
                    >
                        {selectedCategory.skills.map((skill, index) => (
                            <SkillNode
                                key={skill.id}
                                skill={skill}
                                position={nodePositions[index]!}
                            />
                        ))}
                    </ul>
                )}
            </div>

            <p className="visually-hidden" aria-live="polite" aria-atomic="true">
                {selectedCategory
                    ? `${selectedCategory.title}, ${selectedCategory.skills.length} technologies`
                    : 'Choose a skill category'}
            </p>

            {selectedCategory && (
                <div className={styles.selectedWork}>
                    <RelatedProjects relatedWork={selectedCategory.relatedWork} />
                </div>
            )}
        </div>
    );
}
