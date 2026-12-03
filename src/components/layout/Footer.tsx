import { profile } from '@/data/profile';

import { SocialLinks } from '@/components/ui/SocialLinks';

import styles from './Footer.module.css';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.inner}>
                    <p className={styles.copyright}>
                        © {currentYear} {profile.name}
                    </p>

                    <SocialLinks />
                </div>
            </div>
        </footer>
    );
}
