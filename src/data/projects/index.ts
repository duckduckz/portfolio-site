import type { Project } from '@/types/project';

import { cloudboardArena } from './cloudboardArena';
import { craftPatternAi } from './craftPatternAi';
import { mtgRulesAssistant } from './mtgRulesAssistant';
import { invariantGuardian } from './invariantGuardian';

export const projects: readonly Project[] = [
    cloudboardArena,
    craftPatternAi,
    mtgRulesAssistant,
    invariantGuardian,
];
