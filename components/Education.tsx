import Section from "./Section";
import { education, languages, softSkills } from "@/constants/index";
import { GraduationCap, Languages as LanguagesIcon, Sparkles } from "lucide-react";

const Education = () => {
  return (
    <Section id="education" className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Education Card */}
        <div className="p-5 rounded-xl border border-border/70 bg-card/40 flex flex-col gap-3 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <GraduationCap className="size-5" />
            <h3 className="font-mono text-base text-foreground">Education</h3>
          </div>
          <div>
            <h4 className="font-semibold text-sm leading-snug">{education.degree}</h4>
            <p className="text-xs text-muted-foreground mt-1">{education.institution}</p>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                {education.status}
              </span>
              <span className="text-xs text-muted-foreground">{education.period}</span>
            </div>
          </div>
        </div>

        {/* Languages Card */}
        <div className="p-5 rounded-xl border border-border/70 bg-card/40 flex flex-col gap-3 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <LanguagesIcon className="size-5" />
            <h3 className="font-mono text-base text-foreground">Languages</h3>
          </div>
          <div className="space-y-2.5 pt-1">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{lang.name}</span>
                <span className="text-xs text-muted-foreground bg-accent/40 px-2 py-0.5 rounded">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills Card */}
        <div className="p-5 rounded-xl border border-border/70 bg-card/40 flex flex-col gap-3 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Sparkles className="size-5" />
            <h3 className="font-mono text-base text-foreground">Work Style & Strengths</h3>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/50"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Education;
