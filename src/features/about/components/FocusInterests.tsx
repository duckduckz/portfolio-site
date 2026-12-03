import { useId } from 'react';

import { interests } from '@/data/interests';

import { InterestIcon } from '@/components/ui/InterestIcon';

import styles from '../pages/AboutPage.module.css';

export function FocusInterests() {
    const headingId = useId();

    return (
        <section className={styles.interestsSection} aria-labelledby={headingId}>
            <h3 id={headingId} className={styles.interestsHeading}>
                Focus &amp; Interests.
            </h3>

            <ul className={styles.interestsList} aria-label="Personal interests">
                {interests.map((interest) => (
                    <li key={interest.id} className={styles.interest}>
                        <div className={styles.interestIcon}>
                            <InterestIcon icon={interest.icon} size={38} />
                        </div>

                        <span className={styles.interestLabel}>{interest.label}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
