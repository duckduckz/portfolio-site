import type { ReactNode } from 'react';

interface ExternalLinkProps {
    readonly href: string;
    readonly children: ReactNode;
    readonly className?: string;
    readonly ariaLabel?: string;
}

export function ExternalLink({ href, children, className, ariaLabel }: ExternalLinkProps) {
    const isWebLink = /^https?:\/\//i.test(href);

    return (
        <a
            href={href}
            className={className}
            aria-label={ariaLabel}
            target={isWebLink ? '_blank' : undefined}
            rel={isWebLink ? 'noopener noreferrer' : undefined}
        >
            {children}
        </a>
    );
}
