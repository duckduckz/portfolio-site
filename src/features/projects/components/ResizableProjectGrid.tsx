import { useId } from 'react';

import type { CSSProperties, ReactNode } from 'react';

import { Code, Layers, Network, RotateCcw, Settings } from 'lucide-react';

import { useProjectPanelLayout } from '../hooks/useProjectPanelLayout';

import { ProjectPanel } from './ProjectPanel';
import { ResizeHandle } from './ResizeHandle';

import styles from './ResizableProjectGrid.module.css';

interface ResizableProjectGridProps {
    readonly overview: ReactNode;
    readonly techStack: ReactNode;
    readonly architecture: ReactNode;
    readonly implementation: ReactNode;
}

export function ResizableProjectGrid({
    overview,
    techStack,
    architecture,
    implementation,
}: ResizableProjectGridProps) {
    const id = useId();

    const {
        layout,
        gridRef,
        isResizing,
        startResize,
        moveResize,
        finishResize,
        cancelResize,
        handleKeyDown,
        resetLayout,
    } = useProjectPanelLayout();

    const overviewId = `${id}-overview`;

    const techStackId = `${id}-tech-stack`;

    const architectureId = `${id}-architecture`;

    const implementationId = `${id}-implementation`;

    const instructionsId = `${id}-instructions`;

    const gridStyle = {
        '--column-split': `${layout.columnSplit}%`,

        '--row-split': `${layout.rowSplit}%`,
    } as CSSProperties;

    const resizeEvents = {
        onPointerDown: startResize,
        onPointerMove: moveResize,
        onPointerUp: finishResize,
        onPointerCancel: cancelResize,
        onKeyDown: handleKeyDown,
    };

    return (
        <section className={styles.workspace} aria-label="Project technical workspace">
            <div className={styles.toolbar}>
                <p className={styles.resizeHint}>Drag the dividers to resize panels.</p>

                <button type="button" className={styles.resetButton} onClick={resetLayout}>
                    <RotateCcw size={16} aria-hidden="true" />
                    Reset layout
                </button>
            </div>

            <p id={instructionsId} className="visually-hidden">
                Use the arrow keys to resize. Hold Shift for larger adjustments. Use Home or End on
                an individual divider to reach its minimum or maximum size.
            </p>

            <div
                ref={gridRef}
                className={styles.grid}
                style={gridStyle}
                data-testid="project-panel-grid"
                data-resizing={isResizing}
            >
                <ProjectPanel id={overviewId} title="Project Overview" icon={Layers}>
                    {overview}
                </ProjectPanel>

                <ProjectPanel id={techStackId} title="Tech Stack" icon={Code}>
                    {techStack}
                </ProjectPanel>

                <ProjectPanel id={architectureId} title="System Architecture" icon={Network}>
                    {architecture}
                </ProjectPanel>

                <ProjectPanel id={implementationId} title="Implementation Details" icon={Settings}>
                    {implementation}
                </ProjectPanel>

                <ResizeHandle
                    {...resizeEvents}
                    axis="column"
                    value={layout.columnSplit}
                    controls={`${overviewId} ${architectureId}`}
                    instructionsId={instructionsId}
                />

                <ResizeHandle
                    {...resizeEvents}
                    axis="row"
                    value={layout.rowSplit}
                    controls={`${overviewId} ${techStackId}`}
                    instructionsId={instructionsId}
                />

                <ResizeHandle
                    {...resizeEvents}
                    axis="both"
                    controls={`${overviewId} ${techStackId} ${architectureId} ${implementationId}`}
                    instructionsId={instructionsId}
                />
            </div>
        </section>
    );
}
