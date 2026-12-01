import { profile } from '@/data/profile';

import styles from './App.module.css';

function App() {
    const [prefix, emphasis, suffix] = profile.jobTitleParts;

    return (
        <main className={`${styles.app} container`}>
            <section className={styles.introduction}>
                <h1 className="type-hero-name">
                    {profile.name}
                </h1>

                <h2 className="type-hero-role">
                    {prefix}{' '}
                    <span className="type-outline">
                        {emphasis}
                    </span>{' '}
                    {suffix}
                </h2>

                <p className="type-body text-secondary">
                    {profile.introduction}
                </p>

                <img
                    className={styles.illustration}
                    src={profile.heroIllustration}
                    alt={profile.heroIllustrationAlt}
                    width={1600}
                    height={1200}
                    fetchPriority="high"
                />
            </section>
        </main>
    );
}

export default App;