import { ArrowUpRight, Mail } from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';

import { socialLinks } from '@/data/socialLinks';

import type { SocialPlatform } from '@/types/social';

import { ExternalLink } from '@/components/ui/ExternalLink';

import styles from '../pages/ContactPage.module.css';

const contactIcons = {
    email: Mail,
    github: FaGithub,
    linkedin: FaLinkedin,
};

const contactOrder: readonly SocialPlatform[] = ['email', 'github', 'linkedin'];

function getDisplayAddress(href: string): string {
    return href
        .replace(/^mailto:/i, '')
        .replace(/^https?:\/\//i, '')
        .replace(/^www\./i, '')
        .replace(/\/$/, '');
}

export function ContactInformation() {
    return (
        <address className={styles.contactInformation}>
            <ul className={styles.contactList} aria-label="Contact methods">
                {contactOrder.map((platform) => {
                    const link = socialLinks.find((item) => item.id === platform);

                    if (!link) {
                        return null;
                    }

                    const Icon = contactIcons[platform];

                    return (
                        <li key={platform} className={styles.contactItem}>
                            <ExternalLink href={link.href} className={styles.contactLink}>
                                <span className={styles.contactIcon}>
                                    <Icon size={30} aria-hidden="true" />
                                </span>

                                <span className={styles.contactDetails}>
                                    <span className={styles.contactLabel}>{link.label}</span>

                                    <span className={styles.contactAddress}>
                                        {getDisplayAddress(link.href)}

                                        {platform !== 'email' && (
                                            <ArrowUpRight size={15} aria-hidden="true" />
                                        )}
                                    </span>
                                </span>
                            </ExternalLink>
                        </li>
                    );
                })}
            </ul>
        </address>
    );
}
