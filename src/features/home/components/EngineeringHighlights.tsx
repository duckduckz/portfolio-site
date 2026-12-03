import { engineeringHighlights } from '@/data/highlights';

import { InterestIcon } from '@/components/ui/InterestIcon';

import styles from '../pages/HomePage.module.css';

export function EngineeringHighlights() {
    return (
        <section className={styles.highlights} aria-label="Engineering focus">
            <ul className={styles.highlightsList} aria-label="Engineering highlights">
                {engineeringHighlights.map((highlight) => (
                    <li key={highlight.id} className={styles.highlight}>
                        <div className={styles.highlightIcon}>
                            <InterestIcon icon={highlight.icon} size={42} />
                        </div>

                        <span className={styles.highlightLabel}>{highlight.label}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
