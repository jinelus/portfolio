import Section from "./Section";
import { skillCategories } from "@/constants";
import {
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNestjs,
  SiNodedotjs,
  SiFastify,
  SiExpress,
  SiSwagger,
  SiPostgresql,
  SiRedis,
  SiMysql,
  SiPrisma,
  SiDocker,
  SiGithub,
  SiGithubactions,
  SiSanity,
  SiTurborepo,
  SiVercel,
  SiAmazonaws,
  SiFirebase,
  SiFigma,
  SiGraphql,
  SiKubernetes
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { Layers, Database, Palette, Globe, Bot, Code2, Wrench, Sparkles } from "lucide-react";
import React from "react";

// Icon mapping with exact brand colors
const iconMap: Record<string, { icon: React.ElementType; color: string }> = {
  "TypeScript": { icon: SiTypescript, color: "#3178C6" },
  "JavaScript": { icon: SiJavascript, color: "#F7DF1E" },
  "Java": { icon: FaJava, color: "#E76F00" },
  "HTML5": { icon: SiHtml5, color: "#E34F26" },
  "CSS3": { icon: SiCss3, color: "#1572B6" },
  "React": { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  "TanStack Start": { icon: Layers, color: "#FF4154" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "shadcn/ui": { icon: Palette, color: "#FFFFFF" },
  "NestJS": { icon: SiNestjs, color: "#E0234E" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  "Fastify": { icon: SiFastify, color: "#FFFFFF" },
  "Express.js": { icon: SiExpress, color: "#E5E5E5" },
  "REST APIs": { icon: Globe, color: "#38BDF8" },
  "OpenAPI / Swagger": { icon: SiSwagger, color: "#85EA2D" },
  "GraphQL": { icon: SiGraphql, color: "#E10098" },
  "Kubernetes": { icon: SiKubernetes, color: "#326CE5" },
  "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
  "Redis": { icon: SiRedis, color: "#DC382D" },
  "MySQL": { icon: SiMysql, color: "#4479A1" },
  "Prisma": { icon: SiPrisma, color: "#2D3748" },
  "Drizzle ORM": { icon: Database, color: "#C5F74F" },
  "Docker": { icon: SiDocker, color: "#2496ED" },
  "Git & GitHub": { icon: SiGithub, color: "#F05032" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  "Sanity CMS": { icon: SiSanity, color: "#F03E2F" },
  "Turborepo": { icon: SiTurborepo, color: "#EF4444" },
  "Vercel": { icon: SiVercel, color: "#FFFFFF" },
  "AWS": { icon: SiAmazonaws, color: "#FF9900" },
  "Firebase": { icon: SiFirebase, color: "#FFCA28" },
  "Figma": { icon: SiFigma, color: "#F24E1E" },
  "Codex & Claude": { icon: Bot, color: "#A855F7" },
  "AI Driven Development": { icon: Sparkles, color: "#38BDF8" }
};

const Skills = () => {
  return (
    <Section className="flex flex-col gap-8" id="skills">
      <div className="flex flex-col gap-2">
        <h2 className="font-bold text-2xl font-mono flex items-center gap-2">
          <Code2 className="size-6 text-primary" />
          Technical Skills
        </h2>
        <p className="text-muted-foreground text-sm">
          Core technologies, frameworks, and developer tools applied in building production systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.category}
            className="rounded-xl border border-border/70 bg-card/40 p-5 md:p-6 space-y-4 shadow-sm backdrop-blur-sm"
          >
            <div className="space-y-1">
              <h3 className="font-bold text-lg text-foreground font-mono">
                {category.category}
              </h3>
              <p className="text-xs text-muted-foreground">
                {category.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {category.skills.map((skill) => {
                const config = iconMap[skill.name] || { icon: Wrench, color: "#94A3B8" };
                const Icon = config.icon;
                return (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/60 bg-secondary/30 hover:bg-secondary/60 hover:border-primary/50 transition-all text-xs md:text-sm font-medium text-foreground group"
                  >
                    <Icon
                      className="size-4 shrink-0 transition-transform group-hover:scale-110"
                      style={{ color: config.color }}
                    />
                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
