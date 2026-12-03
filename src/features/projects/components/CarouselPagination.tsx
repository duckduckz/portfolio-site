import type { Project } from '@/types/project';

import styles from './ProjectCarousel.module.css';

interface CarouselPaginationProps {
    readonly projects: readonly Project[];
    readonly activeIndex: number;
    readonly onSelect: (index: number) => void;
}

export function CarouselPagination({ projects, activeIndex, onSelect }: CarouselPaginationProps) {
    return (
        <div className={styles.pagination} role="group" aria-label="Choose a project">
            {projects.map((project, index) => (
                <button
                    key={project.id}
                    type="button"
                    className={styles.paginationButton}
                    aria-label={`Show ${project.name}`}
                    aria-pressed={index === activeIndex}
                    onClick={() => onSelect(index)}
                >
                    <span className={styles.dot} />
                </button>
            ))}
        </div>
    );
}
