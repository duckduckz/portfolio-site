import { profile } from '@/data/profile';

import styles from '../pages/AboutPage.module.css';

const facts = [
    {
        id: 'location',

        label: 'Location',

        value: profile.country,
    },
    {
        id: 'focus',

        label: 'Focus',

        value: profile.professionalFocus,
    },
    {
        id: 'interest',

        label: 'Interest',

        value: profile.technicalInterest,
    },
] as const;

export function ProfileFacts() {
    return (
        <dl className={styles.profileFacts} aria-label="Profile facts">
            {facts.map((fact) => (
                <div key={fact.id} className={styles.profileFact}>
                    <dt className={styles.factLabel}>{fact.label}</dt>

                    <dd className={styles.factValue}>{fact.value}</dd>
                </div>
            ))}
        </dl>
    );
}
