import type { SkillIconId } from '@/types/skill';

import { TechnologyIcon } from './TechnologyIcon';

import styles from './Ui.module.css';

interface TechTagProps {
    readonly name: string;
    readonly icon?: SkillIconId;
}

export function TechTag({ name, icon }: TechTagProps) {
    return (
        <span className={styles.techTag}>
            {icon && <TechnologyIcon icon={icon} />}

            <span>{name}</span>
        </span>
    );
}
