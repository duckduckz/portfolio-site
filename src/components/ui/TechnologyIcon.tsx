import {
    FaBrain,
    FaBroadcastTower,
    FaCheckCircle,
    FaCloud,
    FaCode,
    FaCss3Alt,
    FaDatabase,
    FaDocker,
    FaFileCode,
    FaFlask,
    FaGitAlt,
    FaGithub,
    FaHtml5,
    FaJava,
    FaJs,
    FaLayerGroup,
    FaProjectDiagram,
    FaPython,
    FaReact,
    FaRobot,
    FaTheaterMasks,
} from 'react-icons/fa';

import { SiDotnet, SiPostgresql, SiTypescript, SiVite, SiVitest } from 'react-icons/si';

import type { IconType } from 'react-icons';

import type { SkillIconId } from '@/types/skill';

const technologyIcons: Record<SkillIconId, IconType> = {
    csharp: FaCode,
    python: FaPython,
    java: FaJava,
    dotnet: SiDotnet,
    api: FaCode,
    signalr: FaBroadcastTower,
    react: FaReact,
    typescript: SiTypescript,
    javascript: FaJs,
    html: FaHtml5,
    css: FaCss3Alt,
    vite: SiVite,
    sql: FaDatabase,
    postgresql: SiPostgresql,
    azure: FaCloud,
    docker: FaDocker,
    llm: FaBrain,
    rag: FaLayerGroup,
    agent: FaRobot,
    'structured-output': FaFileCode,
    git: FaGitAlt,
    github: FaGithub,
    xunit: FaFlask,
    vitest: SiVitest,
    playwright: FaTheaterMasks,
    testing: FaCheckCircle,
    architecture: FaProjectDiagram,
};

interface TechnologyIconProps {
    readonly icon: SkillIconId;
    readonly size?: number;
}

export function TechnologyIcon({ icon, size = 18 }: TechnologyIconProps) {
    const Icon = technologyIcons[icon];

    return <Icon size={size} aria-hidden="true" />;
}
