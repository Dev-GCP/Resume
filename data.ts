import { ExperienceItem, TimelineItem, SkillCategory, Certificate, Project } from './types';

export const PERSONAL_INFO = {
    name: "Hardik Garg",
    title: "Cloud Analyst | AI & Security Enthusiast",
    location: "Noida, India",
    tagline: "Securing cloud identities and building AI-driven security workflows.",
    phone: "+91 86278 29733",
    email: "hardikgarg3090@gmail.com",
    linkedin: "https://www.linkedin.com/in/hardik-garg-4a9138245",
    github: "https://github.com/hardikgarg",
    photo: "./profile.jpg", // Ensure you save your image as profile.jpg in the public folder
    bio: "Security and AI-focused Cloud Analyst with experience in Azure identity management, MFA, Intune device operations, and enterprise access control. Skilled in resolving high-volume incident and service request tickets, securing user identities, and ensuring compliance across cloud environments. Hands-on with AI-driven tools and modern cloud platforms, with project exposure in system monitoring, migration activities, and advanced identity workflows. Strong foundation in cloud architecture, networking, and infrastructure, coupled with a keen interest in leveraging AI to enhance security posture and operational efficiency."
};

export const TIMELINE_DATA: TimelineItem[] = [
    {
        id: '1',
        role: "Analyst",
        company: "HCLTech",
        period: "09/2024 – Present",
        details: "Manage identity, MFA, Intune, Azure Portal, Entra ID, ServiceNow; resolve 150+ tickets/month.",
        type: 'work'
    },
    {
        id: '2',
        role: "Contractor",
        company: "Mondelēz International",
        period: "04/2024 – 06/2025",
        details: "Server health checks, patch rollouts, system reliability; client incentive for BSOD patch work.",
        type: 'work'
    },
    {
        id: '3',
        role: "Project Intern",
        company: "HCLTech",
        period: "04/2024 – 09/2024",
        details: "System monitoring, operational security reports, Cyolo & Azure Portal, migration support.",
        type: 'work'
    },
    {
        id: '4',
        role: "Scholar",
        company: "HCLTech",
        period: "09/2023 – 03/2024",
        details: "Cloud fundamentals, Azure, networking, identity labs.",
        type: 'education'
    }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
    {
        id: 'exp1',
        role: "Analyst",
        company: "HCLTech",
        location: "Noida, India",
        period: "09/2024 – Present",
        achievements: [
            "Manage identity, MFA configurations, and corporate device operations across Azure enterprise environments.",
            "Resolve 150+ tickets monthly (incidents, access requests, provisioning, troubleshooting).",
        ],
        tools: ["Azure Portal", "Entra ID", "Intune", "ServiceNow"]
    },
    {
        id: 'exp2',
        role: "Contractor",
        company: "Mondelēz International",
        location: "Remote/Hybrid",
        period: "04/2024 – 06/2025",
        achievements: [
            "Server health checks, troubleshooting, and coordination with IT teams.",
            "Assisted in patch rollout for BSOD fix — testing, validation, earned client incentive."
        ],
        tools: ["Windows Server", "Patch Management", "System Health Tools"]
    },
    {
        id: 'exp3',
        role: "Project Intern",
        company: "HCLTech",
        location: "Noida, India",
        period: "04/2024 – 09/2024",
        achievements: [
            "Performed system monitoring and operational security reporting.",
            "Worked with Cyolo and Azure Portal for secure access and authentication flows."
        ],
        tools: ["Cyolo", "Azure Portal", "Monitoring Tools"]
    },
    {
        id: 'exp4',
        role: "Scholar",
        company: "HCLTech",
        location: "Noida, India",
        period: "09/2023 – 03/2024",
        achievements: [
            "Completed training in cloud fundamentals, identity labs, and network configuration."
        ],
        tools: ["Azure Fundamentals", "Networking", "Identity Labs"]
    }
];

export const SKILLS_DATA: SkillCategory[] = [
    {
        category: "Cloud",
        skills: ["Azure", "Google Cloud Platform", "Entra ID", "Intune"],
        details: "Deep expertise in Azure Identity and GCP fundamentals.",
        level: 90
    },
    {
        category: "Security",
        skills: ["IAM", "MFA", "Device Security", "Access Control", "Identity Governance"],
        details: "Focus on zero-trust architecture and identity protection.",
        level: 85
    },
    {
        category: "AI & Automation",
        skills: ["Vertex AI", "Prompt Engineering", "AI Security Workflows"],
        details: "Leveraging GenAI for operational efficiency.",
        level: 75
    },
    {
        category: "DevOps / Tools",
        skills: ["PowerShell", "Git", "Monitoring Tools", "ServiceNow"],
        details: "Scripting and operational tool management.",
        level: 80
    },
    {
        category: "Programming",
        skills: ["Python", "Ansible"],
        details: "Automation scripting and configuration management.",
        level: 70
    }
];

export const CERTIFICATES_DATA: Certificate[] = [
    { id: 'c1', title: "Microsoft Certified: Azure Administrator Associate", issuer: "Microsoft", year: "2024", description: "Validated expertise in implementing, managing, and monitoring an organization's Microsoft Azure environment." },
    { id: 'c2', title: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft", year: "2024", description: "Foundational knowledge of cloud services and how those services are provided with Microsoft Azure." },
    { id: 'c3', title: "AWS Cloud Practitioner Essentials", issuer: "AWS", year: "2024", description: "Overall understanding of the AWS Cloud platform." },
    { id: 'c4', title: "Choosing Serverless Containers for .NET", issuer: "AWS", year: "2024", description: "Specialized training on container orchestration." },
    { id: 'c5', title: "Data Analytics & Visualization Simulation", issuer: "Accenture North America", year: "2024", description: "Practical simulation of data analysis workflows." },
    { id: 'c6', title: "Software Engineering Simulation", issuer: "Goldman Sachs", year: "2024", description: "Real-world engineering scenarios and problem solving." },
    { id: 'c7', title: "Vertex AI Search & Conversation", issuer: "Google", year: "2024", description: "Building search and chat applications using Vertex AI." },
    { id: 'c8', title: "Advanced Enterprise Search", issuer: "Google", year: "2024", description: "Enterprise-grade search solutions." },
    { id: 'c9', title: "Text Prompt Engineering Techniques", issuer: "Google", year: "2024", description: "Optimizing LLM prompts for better output." },
    { id: 'c10', title: "Professional & Life Skills", issuer: "Amity University", year: "2024", description: "Soft skills and professional development." },
];

export const EDUCATION_DATA = {
    degree: "Bachelor’s in Computer Technology / Computer Systems Technology",
    university: "Amity University Online",
    period: "01/2023 – 12/2026",
    currentYear: 2, // Approximation for progress bar
    totalYears: 4
};

export const PROJECTS_DATA: Project[] = [
    {
        id: 'p1',
        title: "Identity Management Lab",
        description: "A simulated enterprise environment demonstrating secure user onboarding, MFA enforcement, and access reviews using Entra ID.",
        tags: ["Entra ID", "Azure", "MFA", "Security"],
        imageUrl: "https://picsum.photos/600/400?grayscale&blur=2"
    },
    {
        id: 'p2',
        title: "AI-driven Security Workflow",
        description: "Concept automation pipeline using Python and Vertex AI to analyze security logs and suggest remediation steps.",
        tags: ["Vertex AI", "Python", "Ansible", "Automation"],
        imageUrl: "https://picsum.photos/600/401?grayscale&blur=2"
    },
    {
        id: 'p3',
        title: "Operational Security Dashboard",
        description: "Visual dashboard for monitoring device compliance and threat signals in real-time.",
        tags: ["Dashboard", "Monitoring", "Intune"],
        imageUrl: "https://picsum.photos/600/402?grayscale&blur=2"
    }
];