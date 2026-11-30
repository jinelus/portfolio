export interface PlatformExperience {
  title: string;
  points: string[];
  technologies: string[];
}

export interface WorkExperience {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  platforms: PlatformExperience[];
}

export const works: WorkExperience[] = [
  {
    id: 1,
    company: "Fábrica",
    role: "Full-Stack Software Developer",
    period: "July 2023 – Present",
    location: "Erechim, RS – Brazil",
    summary:
      "Develop and maintain production web products within a cross-functional team, contributing across API development, frontend implementation, testing, and continuous delivery.",
    platforms: [
      {
        title: "Digital Healthcare and Education Platform",
        points: [
          "Optimized platform performance, increasing load-tested capacity from 63 to 500 concurrent users (7.9x) without additional server resources.",
          "Engineered a scalable NestJS REST API with RBAC across more than 5 user roles from scratch in a flexible developer team, improving data security for 50 active users across ~20 courses.",
          "Owned end-to-end features spanning course management, subscription workflows, video uploads, and permission-gated content.",
          "Built administrator and healthcare-professional dashboards in React, turning operational data into interactive charts and reports."
        ],
        technologies: [
          "NestJS",
          "Next.js",
          "React",
          "TypeScript",
          "PostgreSQL",
          "Prisma",
          "Tailwind CSS"
        ]
      },
      {
        title: "Dance Festival Management Platform",
        points: [
          "Designed and built an automated ranking engine covering 24 category/age combinations, replacing a manual scoring process and adding deterministic tie-break logic.",
          "Built workshop registration for hundreds of signups, including conflict prevention, capacity limits, waitlists, cancellation reassignment, and check-in certificates.",
          "Worked in a four-developer team on a production platform that supported a festival edition with 60% more registrations than the previous edition."
        ],
        technologies: [
          "NestJS",
          "Next.js",
          "React",
          "TypeScript",
          "PostgreSQL",
          "Prisma",
          "Redis",
          "Docker"
        ]
      },
      {
        title: "Citrosul - Multilingual Corporate Platform",
        points: [
          "Independently architected and built a CMS-driven platform from scratch with 15+ reusable sections across ~10 pages, covering product catalog, recipes, media, maps, and forms.",
          "Delivered the production website in Portuguese, English, and Spanish, later leading a complete frontend rebuild for a new design after ~1 year in production.",
          "Implemented dynamic SEO and webhook-based revalidation to improve organic search visibility and remove manual Vercel CDN cache clears after each content update."
        ],
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Sanity",
          "GROQ",
          "Turborepo"
        ]
      }
    ]
  }
];

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  badge?: string;
  description: string;
  stacks: string[];
  imageUrl?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Limyè",
    subtitle: "Photography Business Platform",
    badge: "In active development",
    imageUrl: "/assets/limye.png",
    stacks: [
      "NestJS (DDD)",
      "TanStack Start",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "Cloudinary",
      "Pusher",
      "Trigger.dev",
      "S3 Storage"
    ],
    description:
      "Architecting a trilingual content platform for photographers with high SEO focus and an AI pipeline for automated content moderation and metadata suggestions across languages. Designed the system architecture end-to-end with payment processing and copyright licensing modules.",
    repoUrl: "https://github.com/jinelus"
  },
  {
    id: 2,
    title: "Workflow Automation Platform",
    subtitle: "Nodebase • n8n Clone & Event-Driven Engine",
    demoUrl: "https://nodebase-front-end-2hfo.vercel.app/",
    imageUrl: "/assets/workflow-automation.png",
    stacks: [
      "TanStack Start",
      "Drizzle ORM",
      "TypeScript",
      "Docker",
      "Trigger.dev",
      "Polar",
      "Tailwind CSS",
      "shadcn/ui",
      "Sentry",
      "React Flow",
      "AI APIs"
    ],
    description:
      "Built and deployed a functional automation platform with 15+ integrations, including AI providers, Gmail, Slack, Discord, Telegram, Stripe, and HTTP requests. Implemented event-driven workflow execution with real-time status tracking.",
    repoUrl: "https://github.com/jinelus"
  },
  {
    id: 3,
    title: "MoodFlix",
    subtitle: "AI-Powered Movie Recommendations",
    demoUrl: "https://moodflix.vercel.app/",
    repoUrl: "https://github.com/jinelus/moodflix",
    imageUrl: "/assets/moodflix.png",
    stacks: [
      "React",
      "Next.js",
      "TypeScript",
      "Gemini AI",
      "Tailwind CSS",
      "Framer Motion"
    ],
    description:
      "A web app offering movie and TV show suggestions tailored to your current and desired mood for a personalized, emotional cinematic journey using Google Gemini AI."
  },
  {
    id: 4,
    title: "Credinote",
    subtitle: "Credit-Tracking for Small Businesses",
    imageUrl: "/assets/credinote.png",
    stacks: [
      "TypeScript",
      "React",
      "Next.js",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    description:
      "A lightweight, intuitive credit-tracking system designed for local retail shops and small businesses to monitor customer credit balances, payment logs, and sales ledger.",
    repoUrl: "https://github.com/jinelus"
  }
];

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    description: "Modern, reactive, and accessible web user interfaces",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TanStack Start" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui" },
      { name: "HTML5" },
      { name: "CSS3" }
    ]
  },
  {
    category: "Backend & APIs",
    description: "Robust, scalable server architectures and RESTful microservices",
    skills: [
      { name: "NestJS" },
      { name: "Node.js" },
      { name: "Fastify" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "OpenAPI / Swagger" },
      { name: "GraphQL" },
      { name: "Kubernetes" }
    ]
  },
  {
    category: "Databases & Infrastructure",
    description: "Relational, in-memory caches, ORMs, and containerized deployments",
    skills: [
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "MySQL" },
      { name: "Prisma" },
      { name: "Drizzle ORM" },
      { name: "Docker" }
    ]
  },
  {
    category: "Languages & Tools",
    description: "Core programming languages, workflows, cloud services, and AI tooling",
    skills: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Java" },
      { name: "Git & GitHub" },
      { name: "GitHub Actions" },
      { name: "Sanity CMS" },
      { name: "Turborepo" },
      { name: "Vercel" },
      { name: "AWS" },
      { name: "Firebase" },
      { name: "Figma" },
      { name: "Codex & Claude" },
      { name: "AI Driven Development" }
    ]
  }
];

export const education = {
  degree: "Undergraduate Degree in Systems Analysis and Development",
  status: "Graduated",
  period: "February 2023 – February 2026",
  institution: "Universidade Regional Integrada do Alto Uruguai e das Missões (URI)",
  location: "Erechim, RS – Brazil"
};

export const languages = [
  { name: "Portuguese", level: "Native" },
  { name: "French", level: "Native" },
  { name: "English", level: "Professional Proficiency" }
];

export const softSkills = [
  "Ownership",
  "Autonomy",
  "Problem-solving",
  "Adaptability",
  "Cross-functional collaboration",
  "Product thinking"
];

export const contacts = [
  {
    type: "email",
    imageProfile: "/assets/profil-1.png",
    title: "Say hello",
    link: "mailto:inelusjudelin01@gmail.com",
    subtitle: "inelusjudelin01@gmail.com"
  },
  {
    type: "linkedin",
    imageProfile: "/assets/profil-1.png",
    title: "Judelin Inélus",
    link: "https://www.linkedin.com/in/judelininelus",
    subtitle: "linkedin.com/in/judelininelus"
  },
  {
    type: "github",
    imageProfile: "/assets/profil-1.png",
    title: "GitHub Profile",
    link: "https://github.com/jinelus",
    subtitle: "github.com/jinelus"
  }
];