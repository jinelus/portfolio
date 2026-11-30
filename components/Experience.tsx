import Section from "./Section";
import { works } from "@/constants/index";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { FabricaLogo } from "./icons/FabricaLogo";

const Experience = () => {
  return (
    <Section id="experience" className="space-y-8">
      <div className="flex flex-col gap-2">
        <h2 className="font-bold text-2xl font-mono flex items-center gap-2">
          <Briefcase className="size-6 text-primary" />
          Work Experience
        </h2>
        <p className="text-muted-foreground text-sm">
          Hands-on track record delivering production-grade web systems in agile developer teams.
        </p>
      </div>

      <div className="space-y-8">
        {works.map((work) => (
          <div
            key={work.id}
            className="rounded-xl border border-border/70 bg-card/40 p-6 md:p-8 space-y-6 shadow-sm backdrop-blur-sm"
          >
            {/* Header: Company & Role */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-5">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <FabricaLogo />
                  <span className="sr-only">{work.company}</span>
                </div>
                <p className="text-base font-semibold text-muted-foreground">
                  {work.role}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground font-mono">
                <Calendar className="size-4 text-primary" />
                <span>{work.period}</span>
              </div>
            </div>

            {/* General Summary */}
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {work.summary}
            </p>

            {/* Production Platforms Built */}
            <div className="space-y-5 pt-2">
              <h3 className="text-xs uppercase tracking-wider font-mono text-primary font-bold">
                Flagship Production Platforms Built & Maintained:
              </h3>

              <div className="grid grid-cols-1 gap-5">
                {work.platforms.map((platform, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-lg border border-border/50 bg-secondary/20 hover:bg-secondary/30 transition-colors space-y-3"
                  >
                    <h4 className="font-semibold text-base text-foreground flex items-center gap-2">
                      <span className="size-2 rounded-full bg-primary" />
                      {platform.title}
                    </h4>

                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {platform.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {platform.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs font-mono rounded bg-accent/40 text-foreground border border-border/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
