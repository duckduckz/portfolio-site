import { Illustration } from './Illustration';

import styles from './Ui.module.css';

interface PageHeadingProps {
    readonly sectionLabel?: string;
    readonly title: string;
    readonly description?: string;
    readonly headingLevel?: 1 | 2;
    readonly decoration?: {
        readonly src: string;
        readonly width: number;
        readonly height: number;
    };
}

export function PageHeading({
    sectionLabel,
    title,
    description,
    headingLevel = 1,
    decoration,
}: PageHeadingProps) {
    const Heading = headingLevel === 1 ? 'h1' : 'h2';

    return (
        <div className={`${styles.pageHeading} ${decoration ? styles.withDecoration : ''}`}>
            <div className={styles.headingContent}>
                {sectionLabel && (
                    <p className={`type-label text-secondary ${styles.sectionLabel}`}>
                        {sectionLabel}
                    </p>
                )}

                <div className={styles.headingRow}>
                    <Heading className={`type-page-title ${styles.headingTitle}`}>{title}</Heading>

                    {description && <p className={styles.headingDescription}>{description}</p>}
                </div>
            </div>

            {decoration && (
                <div className={styles.headingDecoration} aria-hidden="true">
                    <Illustration
                        src={decoration.src}
                        alt=""
                        width={decoration.width}
                        height={decoration.height}
                    />
                </div>
            )}
        </div>
    );
}
