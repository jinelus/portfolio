import Image from "next/image";
import Section from "./Section";
import Link from "next/link";
import { ImDownload } from "react-icons/im";
import Code from "./Code";
import { BorderBeam } from "./ui/border-beam";
import { Terminal } from "lucide-react";
import {
  SiSpotify,
  SiVisualstudiocode,
  SiOpenai
} from "react-icons/si";

const ClaudeIcon = ({ size = 14, className, style }: { size?: number; className?: string; style?: React.CSSProperties }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={style}
  >
    <path d="M12 2a1 1 0 0 1 1 1v4.06a7.97 7.97 0 0 1 3.54 1.46l2.87-2.87a1 1 0 1 1 1.41 1.41l-2.87 2.87A7.97 7.97 0 0 1 19.41 13H21a1 1 0 1 1 0 2h-1.59a7.97 7.97 0 0 1-1.46 3.54l2.87 2.87a1 1 0 0 1-1.41 1.41l-2.87-2.87A7.97 7.97 0 0 1 13 21.41V22a1 1 0 1 1-2 0v-.59a7.97 7.97 0 0 1-3.54-1.46l-2.87 2.87a1 1 0 0 1-1.41-1.41l2.87-2.87A7.97 7.97 0 0 1 4.59 15H3a1 1 0 1 1 0-2h1.59a7.97 7.97 0 0 1 1.46-3.54L3.18 6.59A1 1 0 1 1 4.59 5.18l2.87 2.87A7.97 7.97 0 0 1 11 6.59V3a1 1 0 0 1 1-1z" />
  </svg>
);

const appsFavorite = [
  {
    icon: SiVisualstudiocode,
    color: "#007ACC",
    name: "VS Code",
  },
  {
    icon: ClaudeIcon,
    color: "#D97706",
    name: "Claude Code",
  },
  {
    icon: SiOpenai,
    color: "#10A37F",
    name: "Codex",
  },
  {
    icon: Terminal,
    color: "#4AF626",
    name: "Termux",
  },
  {
    icon: SiSpotify,
    color: "#1ED760",
    name: "Spotify",
  },
];

const About = () => {
  return (
    <Section
      className="flex flex-col gap-10"
      id="about"
    >
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="relative rounded-md shrink-0">
          <div className="relative size-72 group">
            <Image
              src={"/assets/profil-2.jpg"}
              width={900}
              height={600}
              priority
              alt="Judelin Inélus - Full-Stack Software Developer"
              className="w-full h-full object-cover rounded-md transition-all duration-500 grayscale hover:grayscale-0"
            />
          </div>
          <BorderBeam size={75} borderWidth={2} />
        </div>

        <div className="flex flex-col gap-5">
          <h2 className="font-bold text-2xl font-mono"> About Me </h2>
          <div className="text-justify space-y-3 text-muted-foreground leading-relaxed">
            <p>
              Hi! I'm Judelin, a <span className="text-foreground font-semibold">Full-Stack Software Developer</span> currently living in <Code>Brazil</Code>. I specialize in architecting and shipping resilient, high-performance web products across the entire stack — from interactive React/Next.js interfaces to robust NestJS APIs and scalable relational databases.
            </p>
            <p>
              Driven by a product-first mindset and continuous technical growth, my goal is to lead large-scale engineering initiatives and build software that creates measurable, real-world value.
            </p>
            <p>
              My family is the most important thing to me in this world.
            </p>
          </div>

          <div>
            <span className="text-sm text-muted-foreground">My daily go-to tools:</span>
            <div className="flex flex-wrap mt-2 gap-2">
              {appsFavorite.map((app, _i) => {
                const IconComponent = app.icon;
                return (
                  <Code key={_i} className="text-xs flex items-center gap-1.5 py-1 px-2.5">
                    <IconComponent
                      size={14}
                      style={{ color: app.color }}
                      className="inline shrink-0"
                    />
                    <span>{app.name}</span>
                  </Code>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/assets/JudelinInelus.pdf"
              target="_blank"
              download="Judelin_Inelus_CV.pdf"
              className="bg-primary hover:bg-primary/90 text-primary-foreground py-2.5 px-5 font-bold inline-flex items-center gap-2 rounded-md transition-colors w-fit shadow"
            >
              Download CV <ImDownload className="text-sm" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
