import { ArrowUpRight } from 'lucide-react';

import { ExternalLink } from '@/components/ui/ExternalLink';

import { getProjectLinks } from '@/lib/projectLinks';

import type { Project } from '@/types/project';

import styles from '../pages/ProjectDetailsPage.module.css';
import { FaGithub } from 'react-icons/fa';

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
            {links.map((link) => {
                const Icon = link.kind === 'github' ? FaGithub : ArrowUpRight;

                return (
                    <ExternalLink
                        key={link.kind}
                        href={link.href}
                        className={`${styles.projectLink} ${
                            link.kind === 'live' ? styles.primaryProjectLink : ''
                        }`}
                    >
                        {link.label}

                        <Icon size={18} aria-hidden="true" />
                    </ExternalLink>
                );
            })}
        </div>
    );
}
