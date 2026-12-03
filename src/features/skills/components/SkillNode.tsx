import type { CSSProperties } from 'react';

import type { Skill } from '@/types/skill';

import { TechTag } from '@/components/ui/TechTag';

import type { Position } from '../utils/constellationLayout';

import styles from './SkillConstellation.module.css';

interface SkillNodeProps {
    readonly skill: Skill;

    readonly position: Position;
}

export function SkillNode({ skill, position }: SkillNodeProps) {
    const positionStyle = {
        '--node-x': `${position.x}%`,

        '--node-y': `${position.y}%`,
    } as CSSProperties;

    return (
        <li className={styles.skillNode} style={positionStyle}>
            <TechTag name={skill.name} icon={skill.icon} />
        </li>
    );
}
