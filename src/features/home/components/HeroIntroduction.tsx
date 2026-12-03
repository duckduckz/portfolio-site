import { ArrowUpRight } from 'lucide-react';

import { sectionPaths } from '@/app/routes';

import { profile } from '@/data/profile';

import { ButtonLink } from '@/components/ui/ButtonLink';

import styles from '../pages/HomePage.module.css';

export function HeroIntroduction() {
    return (
        <div className={styles.introduction}>
            <p className={`type-label ${styles.sectionLabel}`}>01 / HOME</p>

            <div className={styles.headings}>
                <h1 id="home-name" className={`type-hero-name ${styles.name}`}>
                    {profile.name}

                    <span className={styles.nameCursor} aria-hidden="true">
                        |
                    </span>
                </h1>

                <h2 className={`type-hero-role ${styles.role}`}>{profile.jobTitle}</h2>
            </div>

            <p className={`type-body text-secondary ${styles.description}`}>
                {profile.introduction}
            </p>

            <div className={styles.actions}>
                <ButtonLink to={sectionPaths.projects}>
                    Explore my work
                    <ArrowUpRight size={22} aria-hidden="true" />
                </ButtonLink>

                <ButtonLink to={sectionPaths.about} variant="text">
                    About me
                </ButtonLink>
            </div>
        </div>
    );
}
