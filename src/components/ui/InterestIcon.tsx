import { Brain, Code, Cpu, Database, Gamepad2, Layers, Network, Scissors } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import type { InterestIconId } from '@/types/interest';

const interestIcons: Record<InterestIconId, LucideIcon> = {
    code: Code,
    database: Database,
    cpu: Cpu,
    gamepad: Gamepad2,
    yarn: Scissors,
    layers: Layers,
    brain: Brain,
    network: Network,
};

interface InterestIconProps {
    readonly icon: InterestIconId;
    readonly size?: number;
}

export function InterestIcon({ icon, size = 40 }: InterestIconProps) {
    const Icon = interestIcons[icon];

    return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}
