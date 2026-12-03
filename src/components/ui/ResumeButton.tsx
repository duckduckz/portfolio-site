import { Download } from 'lucide-react';

import styles from './Ui.module.css';

interface ResumeButtonProps {
    readonly resumeUrl?: string;
}

export function ResumeButton({ resumeUrl }: ResumeButtonProps) {
    if (!resumeUrl) {
        return (
            <button
                type="button"
                className={`${styles.button} ${styles.primary}`}
                disabled
                aria-label="Resume (not available yet)"
                title="Resume not available yet"
            >
                <span>Resume</span>

                <Download size={18} aria-hidden="true" />
            </button>
        );
    }

    return (
        <a href={resumeUrl} download className={`${styles.button} ${styles.primary}`}>
            <span>Resume</span>

            <Download size={18} aria-hidden="true" />
        </a>
    );
}
