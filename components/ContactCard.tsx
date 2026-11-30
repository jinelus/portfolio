import Image from "next/image";
import { Card } from "./ui/card";
import { MdOutlineArrowOutward } from "react-icons/md";
import { SiGmail, SiLinkedin, SiGithub } from "react-icons/si";
import Link from "next/link";
import React from "react";

type ContactCardProps = {
  type?: string;
  imageProfile: string;
  title: string;
  subtitle?: string;
  link?: string;
};

const iconTypeMap: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  email: { icon: SiGmail, color: "#EA4335", bg: "rgba(234, 67, 53, 0.15)" },
  linkedin: { icon: SiLinkedin, color: "#0A66C2", bg: "rgba(10, 102, 194, 0.15)" },
  github: { icon: SiGithub, color: "#FFFFFF", bg: "rgba(255, 255, 255, 0.15)" }
};

const ContactCard = (props: ContactCardProps) => {
  const brand = props.type ? iconTypeMap[props.type] : null;
  const BrandIcon = brand ? brand.icon : null;

  return (
    <Card className="flex w-full sm:flex-1 overflow-hidden border border-border/70 bg-card/40 hover:border-primary/50 transition-colors">
      <Link
        href={props.link || "/"}
        target={props.link?.startsWith("http") ? "_blank" : undefined}
        className="px-5 py-4 w-full h-full flex justify-between items-center cursor-pointer group bg-accent/20 hover:bg-accent/40 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 shrink-0">
            <div className="w-full h-full rounded-full overflow-hidden border border-border/60 bg-primary-foreground">
              <Image
                src={props.imageProfile}
                alt={props.title || "Judelin Inélus"}
                width={150}
                height={150}
                className="object-contain scale-125 w-full h-full"
              />
            </div>
            {BrandIcon && (
              <div
                className="w-5 h-5 rounded-full absolute -right-1 -bottom-1 z-10 flex items-center justify-center border border-border/80 shadow-sm"
                style={{ backgroundColor: brand?.bg || "#1e293b" }}
              >
                <BrandIcon
                  size={12}
                  style={{ color: brand?.color || "#ffffff" }}
                />
              </div>
            )}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
              {props.title}
            </span>
            <span className="text-xs font-mono text-muted-foreground break-all">
              {props.subtitle}
            </span>
          </div>
        </div>
        <div className="group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-125 transition-transform duration-300 text-muted-foreground group-hover:text-primary">
          <MdOutlineArrowOutward size={18} />
        </div>
      </Link>
    </Card>
  );
};

export default ContactCard;
