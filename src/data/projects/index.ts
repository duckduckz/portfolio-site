import type { Project } from '@/types/project';

import { cloudboardArena } from './cloudboardArena';
import { historyAssistant } from './historyAssistant';
import { craftPatternAi } from './craftPatternAi';
import { mtgRulesAssistant } from './mtgRulesAssistant';
import { invariantGuardian } from './invariantGuardian';

export const projects: readonly Project[] = [
    cloudboardArena,
    historyAssistant,
    craftPatternAi,
    mtgRulesAssistant,
    invariantGuardian,
];
