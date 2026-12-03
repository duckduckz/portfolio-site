import { assets } from '@/lib/assets';

import { skillCategories } from '@/data/skills';

import { PageHeading } from '@/components/ui/PageHeading';

import { Illustration } from '@/components/ui/Illustration';

import { SkillsList } from '../components/SkillsList';

import styles from './SkillsPage.module.css';

export function SkillsPage() {
    return (
        <div className={styles.page}>
            <PageHeading
                sectionLabel="03 / SKILLS"
                title="What I Work With."
                headingLevel={2}
                decoration={{
                    src: assets.decorations.mountainLandscape,
                    width: 640,
                    height: 200,
                }}
            />

            <div className={styles.listLayout}>
                <SkillsList categories={skillCategories} />

                <div className={styles.artwork}>
                    <Illustration
                        src={assets.illustrations.skillsDeveloper}
                        alt="Developer wearing glasses carrying books with a black cat on her shoulder"
                        width={1000}
                        height={690}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className={styles.illustration}
                    />
                </div>
            </div>
        </div>
    );
}
