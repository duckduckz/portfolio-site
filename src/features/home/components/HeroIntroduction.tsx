import { ArrowUpRight } from 'lucide-react';

import { sectionPaths } from '@/app/routes';

import { profile } from '@/data/profile';

import { ButtonLink } from '@/components/ui/ButtonLink';
import { SocialLinks } from '@/components/ui/SocialLinks';

import styles from '../pages/HomePage.module.css';

export function HeroIntroduction() {
    return (
        <div className={styles.introduction}>
            <p className={`type-label ${styles.sectionLabel}`}>
                01 / HOME
            </p>

            <h1
                id="home-name"
                className={`type-hero-name ${styles.name}`}
            >
                {profile.name}
            </h1>

            <p className={`type-body text-secondary ${styles.description}`}>
                {profile.introduction}
            </p>

            <div className={styles.heroLinks}>
                <div className={styles.actions}>
                    <ButtonLink to={sectionPaths.projects}>
                        Explore my work

                        <ArrowUpRight
                            size={22}
                            aria-hidden="true"
                        />
                    </ButtonLink>

                    <ButtonLink
                        to={sectionPaths.about}
                        variant="text"
                    >
                        About me
                    </ButtonLink>
                </div>

                <div className={styles.heroSocialLinks}>
                    <SocialLinks />
                </div>
            </div>
        </div>
    );
}