export interface TimelineItem {
    id: string;
    role: string;
    company: string;
    period: string;
    details: string;
    type: 'work' | 'education';
}

export interface ExperienceItem {
    id: string;
    role: string;
    company: string;
    location: string;
    period: string;
    achievements: string[];
    tools: string[];
}

export interface SkillCategory {
    category: string;
    skills: string[];
    details: string;
    level: number; // 0-100
}

export interface Certificate {
    id: string;
    title: string;
    issuer: string;
    year: string;
    description?: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    imageUrl?: string;
    demoUrl?: string;
}
