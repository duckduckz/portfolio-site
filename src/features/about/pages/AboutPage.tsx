import { assets } from '@/lib/assets';

import { Illustration } from '@/components/ui/Illustration';

import { AboutIntroduction } from '../components/AboutIntroduction';

import { ProfileFacts } from '../components/ProfileFacts';

import { FocusInterests } from '../components/FocusInterests';

import styles from './AboutPage.module.css';

export function AboutPage() {
    return (
        <div className={styles.page}>
            <div className={styles.aboutLayout}>
                <div className={styles.aboutContent}>
                    <AboutIntroduction />

                    <ProfileFacts />
                </div>

                <div className={styles.artwork}>
                    <Illustration
                        src={assets.illustrations.aboutDeveloper}
                        alt="Developer reading beside a lamp, books, a laptop and two cats"
                        width={1536}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className={styles.illustration}
                    />
                </div>
            </div>

            <FocusInterests />
        </div>
    );
}
