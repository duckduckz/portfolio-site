import { useEffect, useRef } from 'react';

import type { CSSProperties, KeyboardEvent } from 'react';

import type { Project } from '@/types/project';

import { useProjectCarousel } from '../hooks/useProjectCarousel';

import { getCarouselItemLayout, getRelativeIndex } from '../utils/carouselLayout';

import { ProjectCard } from './ProjectCard';
import { CarouselControls } from './CarouselControls';
import { CarouselPagination } from './CarouselPagination';

import styles from './ProjectCarousel.module.css';

interface ProjectCarouselProps {
    readonly projects: readonly Project[];
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
    const carousel = useProjectCarousel(projects.length);

    const stageRef = useRef<HTMLDivElement>(null);
    const shouldFocusActive = useRef(false);

    const { activeIndex, previousIndex } = carousel;

    const activeProject = projects[activeIndex];

    useEffect(() => {
        if (!shouldFocusActive.current) {
            return;
        }

        shouldFocusActive.current = false;

        stageRef.current?.querySelector<HTMLAnchorElement>('[data-active="true"] a')?.focus({
            preventScroll: true,
        });
    }, [activeIndex]);

    function handleCardSelection(index: number) {
        shouldFocusActive.current = true;

        carousel.selectProject(index);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (projects.length <= 1 || event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        if (event.key === 'ArrowRight') {
            event.preventDefault();

            shouldFocusActive.current = true;

            carousel.goToNext();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();

            shouldFocusActive.current = true;

            carousel.goToPrevious();
        }
    }

    if (!activeProject) {
        return <p className="text-secondary">No projects are available yet.</p>;
    }

    const stageStyle = {
        '--drag-offset': `${carousel.dragOffset}px`,
    } as CSSProperties;

    return (
        <section
            className={styles.carousel}
            aria-label="Project carousel"
            aria-roledescription="carousel"
            data-count={projects.length}
        >
            <div className={styles.viewport}>
                <div
                    ref={stageRef}
                    className={styles.stage}
                    style={stageStyle}
                    data-dragging={carousel.isDragging}
                    onKeyDown={handleKeyDown}
                    onPointerDown={carousel.handlePointerDown}
                    onPointerMove={carousel.handlePointerMove}
                    onPointerUp={carousel.handlePointerUp}
                    onPointerCancel={carousel.handlePointerCancel}
                    onLostPointerCapture={(event) => {
                        if (event.target === event.currentTarget) {
                            carousel.handlePointerCancel(event);
                        }
                    }}
                    onClickCapture={carousel.handleClickCapture}
                    onDragStart={(event) => {
                        event.preventDefault();
                    }}
                >
                    <div className={styles.orbit} aria-hidden="true" />

                    {projects.map((project, index) => {
                        const relativeIndex = getRelativeIndex(index, activeIndex, projects.length);

                        const previousRelativeIndex = getRelativeIndex(
                            index,
                            previousIndex,
                            projects.length,
                        );

                        const layout = getCarouselItemLayout(relativeIndex);

                        const isActive = index === activeIndex;

                        const jumpsAcrossOrbit =
                            Math.abs(relativeIndex - previousRelativeIndex) > 1;

                        const itemStyle = {
                            '--offset': layout.offset,
                            '--scale': layout.scale,
                            '--rotation': `${layout.rotation}deg`,
                            '--offset-y': `${layout.offsetY}px`,
                            '--item-z-index': layout.zIndex,
                        } as CSSProperties;

                        return (
                            <div
                                key={project.id}
                                className={styles.carouselItem}
                                style={itemStyle}
                                hidden={!layout.visible}
                                data-distance={layout.distance}
                                data-active={isActive}
                                data-jump={jumpsAcrossOrbit}
                            >
                                <ProjectCard
                                    project={project}
                                    isActive={isActive}
                                    onSelect={() => {
                                        handleCardSelection(index);
                                    }}
                                />
                            </div>
                        );
                    })}
                </div>

                <CarouselControls
                    disabled={projects.length <= 1}
                    onPrevious={carousel.goToPrevious}
                    onNext={carousel.goToNext}
                />
            </div>

            <CarouselPagination
                projects={projects}
                activeIndex={activeIndex}
                onSelect={carousel.selectProject}
            />

            <p className="visually-hidden" aria-live="polite" aria-atomic="true">
                {activeProject.name}, project {activeIndex + 1} of {projects.length}
            </p>

            <p className={styles.interactionHint}>Drag to explore · Select a project</p>
        </section>
    );
}
