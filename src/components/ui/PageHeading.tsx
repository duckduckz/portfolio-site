import { Illustration } from './Illustration';

import styles from './Ui.module.css';

interface PageHeadingProps {
    readonly sectionLabel?: string;
    readonly title: string;
    readonly description?: string;
    readonly decoration?: {
        readonly src: string;
        readonly width: number;
        readonly height: number;
    };
}

export function PageHeading({ sectionLabel, title, description, decoration }: PageHeadingProps) {
    return (
        <div className={styles.pageHeading}>
            <div className={styles.headingContent}>
                {sectionLabel && <p className="type-label text-secondary">{sectionLabel}</p>}

                <div className={styles.headingRow}>
                    <h1 className="type-page-title">{title}</h1>

                    {description && <p className={styles.headingDescription}>{description}</p>}
                </div>
            </div>

            {decoration && (
                <Illustration
                    src={decoration.src}
                    alt=""
                    width={decoration.width}
                    height={decoration.height}
                    className={styles.headingDecoration}
                />
            )}
        </div>
    );
}
