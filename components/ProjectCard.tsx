"use client";

import { Globe, FolderGit2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type ProjectCardProps = {
  title: string;
  subtitle?: string;
  badge?: string;
  repoUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
  stacks: string[];
  description: string;
};

const ProjectCard = (props: ProjectCardProps) => {
  const [imageError, setImageError] = useState(!props.imageUrl);

  return (
    <div className="flex flex-col rounded-xl border border-border/70 bg-card/40 overflow-hidden shadow-sm hover:border-primary/50 transition-all group backdrop-blur-sm">
      {/* Visual Header / Thumbnail */}
      <div className="relative w-full aspect-video bg-gradient-to-br from-secondary/80 via-background to-secondary/30 flex items-center justify-center overflow-hidden border-b border-border/50">
        {!imageError && props.imageUrl ? (
          <Image
            src={props.imageUrl}
            alt={props.title}
            width={1200}
            height={675}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
            <FolderGit2 className="size-12 text-primary/70 mb-3 group-hover:scale-110 transition-transform" />
            <span className="font-mono text-lg font-bold text-foreground">
              {props.title}
            </span>
            {props.subtitle && (
              <span className="text-xs text-muted-foreground mt-1 max-w-xs">
                {props.subtitle}
              </span>
            )}
          </div>
        )}

        {props.badge && (
          <div className="absolute top-3 right-3 z-10">
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-background/80 text-primary border border-border/60 backdrop-blur-md shadow-sm">
              {props.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between p-5 gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
              {props.title}
            </h3>
          </div>
          {props.subtitle && (
            <p className="text-xs font-mono text-primary/90 font-medium">
              {props.subtitle}
            </p>
          )}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {props.description}
          </p>
        </div>

        <div className="space-y-4 pt-2">
          {/* Stack tags */}
          <div className="flex gap-1.5 flex-wrap">
            {props.stacks.map((stack) => (
              <span
                key={stack}
                className="px-2 py-0.5 border border-border/50 rounded text-xs bg-secondary/40 text-muted-foreground font-mono"
              >
                {stack}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-3 pt-1">
            {props.demoUrl && (
              <Link
                href={props.demoUrl}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold transition-colors"
              >
                <Globe className="size-3.5" />
                <span>Live Demo</span>
              </Link>
            )}
            {props.repoUrl && (
              <Link
                href={props.repoUrl}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/60 bg-secondary/30 hover:bg-secondary/70 text-foreground text-xs font-medium transition-colors"
              >
                <SiGithub className="size-3.5" />
                <span>GitHub</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
