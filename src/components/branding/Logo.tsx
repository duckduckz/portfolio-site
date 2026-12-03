import { Link } from 'react-router';

import { sectionPaths } from '@/app/routes';

import { profile } from '@/data/profile';

import { assets } from '@/lib/assets';

import styles from './Logo.module.css';

export function Logo() {
    return (
        <Link to={sectionPaths.home} className={styles.logo} aria-label={`${profile.name} — Home`}>
            <img src={assets.branding.logo} alt="" width={40} height={40} className={styles.mark} />

            <span className={styles.name}>{profile.name}</span>
        </Link>
    );
}
