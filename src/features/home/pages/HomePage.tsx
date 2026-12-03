import { HomeHero } from '../components/HomeHero';

import { EngineeringHighlights } from '../components/EngineeringHighlights';

import styles from './HomePage.module.css';

export function HomePage() {
    return (
        <div className={styles.page}>
            <HomeHero />

            <EngineeringHighlights />
        </div>
    );
}
