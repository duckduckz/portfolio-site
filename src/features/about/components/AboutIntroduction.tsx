import { profile } from '@/data/profile';

import { PageHeading } from '@/components/ui/PageHeading';

import styles from '../pages/AboutPage.module.css';

export function AboutIntroduction() {
    return (
        <div className={styles.introduction}>
            <PageHeading sectionLabel="04 / ABOUT" title="A little about me." headingLevel={2} />

            <div className={styles.paragraphs}>
                {profile.aboutParagraphs.map((paragraph, index) => (
                    <p key={index} className={styles.paragraph}>
                        {paragraph}
                    </p>
                ))}
            </div>
        </div>
    );
}
