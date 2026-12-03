import { profile } from '@/data/profile';

import { Illustration } from '@/components/ui/Illustration';

import { HeroIntroduction } from './HeroIntroduction';

import styles from '../pages/HomePage.module.css';

export function HomeHero() {
    return (
        <section className={styles.hero} aria-labelledby="home-name">
            <HeroIntroduction />

            <div className={styles.heroArtwork}>
                <Illustration
                    src={profile.heroIllustration}
                    alt={profile.heroIllustrationAlt}
                    width={profile.heroIllustrationWidth}
                    height={profile.heroIllustrationHeight}
                    fetchPriority="high"
                    loading="eager"
                    className={styles.heroIllustration}
                />
            </div>
        </section>
    );
}
