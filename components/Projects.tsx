import { projects } from "@/constants";
import ProjectCard from "./ProjectCard";
import Section from "./Section";
import { FolderGit2 } from "lucide-react";

const Projects = () => {
  return (
    <Section id="projects" className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="font-bold text-2xl font-mono flex items-center gap-2">
          <FolderGit2 className="size-6 text-primary" />
          Selected Projects
        </h2>
        <p className="text-muted-foreground text-sm">
          Independent platforms, full-stack systems, and AI-powered web applications.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
