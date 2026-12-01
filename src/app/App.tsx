import { assets } from '@/lib/assets';

import styles from './App.module.css';

function App() {
    return (
        <main className={`${styles.app} container`}>
            <section className={styles.introduction}>
                <h1 className="type-hero-name">Yaya Zhang</h1>

                <h2 className="type-hero-role">
                    Junior <span className="type-outline">Full-Stack</span> Engineer
                </h2>

                <p className="type-body text-secondary">Personal portfolio website.</p>

                <img
                    className={styles.illustration}
                    src={assets.illustrations.heroDeveloper}
                    alt="Developer wearing glasses and working on a laptop with two cats"
                    width={1600}
                    height={1200}
                    fetchPriority="high"
                />
            </section>
        </main>
    );
}

export default App;
