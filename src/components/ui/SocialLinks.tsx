import { FaGithub, FaLinkedin } from 'react-icons/fa';

import { Mail } from 'lucide-react';

import { socialLinks } from '@/data/socialLinks';

import { IconLink } from './IconLink';

import styles from './Ui.module.css';

const socialIcons = {
    github: FaGithub,
    linkedin: FaLinkedin,
    email: Mail,
};

export function SocialLinks() {
    return (
        <ul className={styles.socialLinks} aria-label="Social links">
            {socialLinks.map((link) => {
                const Icon = socialIcons[link.id];

                return (
                    <li key={link.id}>
                        <IconLink href={link.href} label={link.label}>
                            <Icon size={26} aria-hidden="true" />
                        </IconLink>
                    </li>
                );
            })}
        </ul>
    );
}
