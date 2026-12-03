import { useState } from 'react';

import { assets } from '@/lib/assets';

import { skillCategories } from '@/data/skills';

import { PageHeading } from '@/components/ui/PageHeading';

import { Illustration } from '@/components/ui/Illustration';

import { SkillsList } from '../components/SkillsList';

import { SkillConstellation } from '../components/SkillConstellation';

import styles from './SkillsPage.module.css';

type SkillsView = 'list' | 'constellation';

export function SkillsPage() {
    const [view, setView] = useState<SkillsView>('list');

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

            <div className={styles.viewToolbar}>
                <div className={styles.viewControls} role="group" aria-label="Skills view">
                    <button
                        type="button"
                        className={styles.viewButton}
                        aria-pressed={view === 'list'}
                        onClick={() => {
                            setView('list');
                        }}
                    >
                        List
                    </button>

                    <button
                        type="button"
                        className={styles.viewButton}
                        aria-pressed={view === 'constellation'}
                        onClick={() => {
                            setView('constellation');
                        }}
                    >
                        Constellation
                    </button>
                </div>
            </div>

            {view === 'list' ? (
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
            ) : (
                <SkillConstellation categories={skillCategories} />
            )}
        </div>
    );
}
