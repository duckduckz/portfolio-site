import { profile } from '@/data/profile';

import { Illustration } from '@/components/ui/Illustration';

import styles from './HomePage.module.css';

export function HomePage() {
    return (
        <section className={styles.app}>
            <div className={styles.introduction}>
                <h1 className="type-hero-name">{profile.name}</h1>

                <h2 className="type-hero-role">{profile.jobTitle}</h2>

                <p className="type-body text-secondary">{profile.introduction}</p>

                <Illustration
                    className={styles.illustration}
                    src={profile.heroIllustration}
                    alt={profile.heroIllustrationAlt}
                    width={profile.heroIllustrationWidth}
                    height={profile.heroIllustrationHeight}
                    fetchPriority="high"
                />
            </div>
        </section>
    );
}
