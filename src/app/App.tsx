import { profile } from '@/data/profile';

import styles from './App.module.css';

function App() {
    return (
        <main className={`${styles.app} container`}>
            <section className={styles.introduction}>
                <h1 className="type-hero-name">{profile.name}</h1>

                <h2 className="type-hero-role">{profile.jobTitle}</h2>

                <p className="type-body text-secondary">{profile.introduction}</p>

                <img
                    className={styles.illustration}
                    src={profile.heroIllustration}
                    alt={profile.heroIllustrationAlt}
                    width={profile.heroIllustrationWidth}
                    height={profile.heroIllustrationHeight}
                    fetchPriority="high"
                />
            </section>
        </main>
    );
}

export default App;
