import { Server, Monitor, Database, Brain, Layers } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import type { SkillCategoryIconId } from '@/types/skill';

const categoryIcons: Record<SkillCategoryIconId, LucideIcon> = {
    server: Server,
    browser: Monitor,
    database: Database,
    brain: Brain,
    layers: Layers,
};

interface SkillCategoryIconProps {
    readonly icon: SkillCategoryIconId;

    readonly size?: number;
}

export function SkillCategoryIcon({ icon, size = 32 }: SkillCategoryIconProps) {
    const Icon = categoryIcons[icon];

    return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}
