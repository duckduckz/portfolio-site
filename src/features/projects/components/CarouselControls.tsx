import { ChevronLeft, ChevronRight } from 'lucide-react';

import styles from './ProjectCarousel.module.css';

interface CarouselControlsProps {
    readonly disabled: boolean;
    readonly onPrevious: () => void;
    readonly onNext: () => void;
}

export function CarouselControls({ disabled, onPrevious, onNext }: CarouselControlsProps) {
    return (
        <>
            <button
                type="button"
                className={`${styles.arrow} ${styles.previous}`}
                aria-label="Previous project"
                disabled={disabled}
                onClick={onPrevious}
            >
                <ChevronLeft size={28} aria-hidden="true" />
            </button>

            <button
                type="button"
                className={`${styles.arrow} ${styles.next}`}
                aria-label="Next project"
                disabled={disabled}
                onClick={onNext}
            >
                <ChevronRight size={28} aria-hidden="true" />
            </button>
        </>
    );
}
