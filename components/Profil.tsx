import SocialMedia from "./SocialMedia";
import Section from "./Section";
import Code from "./Code";

const Profil = () => {
  return (
    <Section className="flex flex-col gap-4" id="home">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-base md:text-lg text-foreground font-normal">
            I'm
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary font-caption tracking-tight">
            Judelin INÉLUS
          </h1>
        </div>
        <h2 className="text-muted-foreground font-semibold text-xl sm:text-2xl md:text-3xl w-full leading-tight">
          Full-Stack Software Developer
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Over 3 years of experience building production web applications across frontend and backend, with hands-on expertise in <Code>React</Code>, <Code>Next.js</Code>, <Code>NestJS</Code>, <Code>TypeScript</Code>, and <Code>PostgreSQL</Code>.
        </p>
        <SocialMedia />
      </div>
    </Section>
  );
};

export default Profil;
