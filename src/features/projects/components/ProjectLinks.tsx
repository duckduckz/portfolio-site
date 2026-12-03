import { ArrowUpRight } from 'lucide-react';

import { FaGithub } from 'react-icons/fa';

import type { Project } from '@/types/project';

import { getProjectLinks } from '@/lib/projectLinks';

import { ExternalLink } from '@/components/ui/ExternalLink';

import styles from '../pages/ProjectDetailsPage.module.css';

interface ProjectLinksProps {
    readonly project: Project;
}

export function ProjectLinks({ project }: ProjectLinksProps) {
    const links = getProjectLinks(project);

    if (links.length === 0) {
        return null;
    }

    return (
        <div className={styles.projectLinks} role="group" aria-label="External project links">
            {links.map((link) => (
                <ExternalLink
                    key={link.kind}
                    href={link.href}
                    className={`${styles.externalLink} ${
                        link.kind === 'live' ? styles.liveLink : styles.githubLink
                    }`}
                >
                    {link.kind === 'github' && <FaGithub size={20} aria-hidden="true" />}

                    <span>{link.label}</span>

                    <ArrowUpRight size={18} aria-hidden="true" />
                </ExternalLink>
            ))}
        </div>
    );
}
