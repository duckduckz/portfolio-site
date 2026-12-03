import type { Project } from '@/types/project';

import styles from '../pages/ProjectDetailsPage.module.css';

interface SystemArchitectureProps {
    readonly project: Project;
}

function CloudBoardArchitectureDiagram() {
    return (
        <svg
            viewBox="0 0 520 220"
            role="img"
            aria-label="Conceptual CloudBoard Arena architecture: React communicates with ASP.NET Core through REST and SignalR. The backend contains application and domain logic and communicates with PostgreSQL through Entity Framework Core."
            className={styles.architectureDiagram}
        >
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="8" y="77" width="125" height="58" rx="8" />

                <rect x="174" y="20" width="204" height="172" rx="10" />

                <rect x="187" y="61" width="83" height="42" rx="5" />

                <rect x="282" y="61" width="83" height="42" rx="5" />

                <rect x="187" y="128" width="178" height="43" rx="5" />

                <rect x="416" y="77" width="96" height="58" rx="8" />

                <path d="M133 106 H174" />
                <path d="M140 100 L133 106 L140 112" />
                <path d="M167 100 L174 106 L167 112" />

                <path d="M228 103 V128" />
                <path d="M323 103 V128" />

                <path d="M223 121 L228 128 L233 121" />
                <path d="M318 121 L323 128 L328 121" />

                <path d="M378 106 H416" />
                <path d="M385 100 L378 106 L385 112" />
                <path d="M409 100 L416 106 L409 112" />
            </g>

            <g fill="currentColor" textAnchor="middle" fontSize="12">
                <text x="70" y="101" fontWeight="700">
                    Frontend
                </text>

                <text x="70" y="119">
                    React
                </text>

                <text x="276" y="44" fontWeight="700">
                    ASP.NET Core Backend
                </text>

                <text x="228" y="85">
                    REST API
                </text>

                <text x="323" y="85">
                    SignalR
                </text>

                <text x="276" y="147">
                    Application &amp; Domain
                </text>

                <text x="276" y="161">
                    Logic
                </text>

                <text x="464" y="101" fontWeight="700">
                    Database
                </text>

                <text x="464" y="119">
                    PostgreSQL
                </text>

                <text x="397" y="91" fontSize="9">
                    EF Core
                </text>

                <text x="260" y="212" fontSize="11">
                    Containerized application environment
                </text>
            </g>
        </svg>
    );
}

export function SystemArchitecture({ project }: SystemArchitectureProps) {
    const architecture = project.architecture;

    const hasDiagram = Boolean(architecture.image) || project.slug === 'cloudboard-arena';

    const statusLabel =
        architecture.status === 'verified' ? 'Verified architecture' : 'Conceptual architecture';

    return (
        <div className={styles.architecture}>
            {hasDiagram && (
                <figure className={styles.architectureFigure}>
                    {architecture.image ? (
                        <img
                            src={architecture.image.src}
                            alt={architecture.image.alt}
                            className={styles.architectureDiagram}
                            loading="lazy"
                        />
                    ) : (
                        <CloudBoardArchitectureDiagram />
                    )}

                    <figcaption className={styles.architectureCaption}>{statusLabel}</figcaption>
                </figure>
            )}

            {!hasDiagram && <p className={styles.architectureCaption}>{statusLabel}</p>}

            <details
                className={styles.architectureComponents}
                open={!hasDiagram ? true : undefined}
            >
                <summary>Architecture notes</summary>

                <div className={styles.architectureNotes}>
                    <p className={styles.architectureDescription}>{architecture.description}</p>

                    <ul className={styles.componentList}>
                        {architecture.components.map((component) => (
                            <li key={component.id}>
                                <strong>{component.name}</strong>

                                <p>{component.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </details>
        </div>
    );
}
