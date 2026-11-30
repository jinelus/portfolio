import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Exo_2 } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://portfolio-delta-orpin-80.vercel.app";

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Judelin Inélus • Full-Stack Software Developer",
    template: "%s | Judelin Inélus",
  },
  description:
    "Official portfolio of Judelin Inélus (Judelin Inelus). Full-Stack Software Developer with 3+ years of experience building production web applications across frontend and backend (React, Next.js, NestJS, TypeScript, PostgreSQL).",
  applicationName: "Judelin Inélus Portfolio",
  authors: [
    {
      name: "Judelin Inélus",
      url: siteUrl,
    },
  ],
  generator: "Next.js",
  keywords: [
    "Judelin Inélus",
    "Judelin Inelus",
    "Judelin INÉLUS",
    "Inélus Judelin",
    "Inelus Judelin",
    "jinelus",
    "Judelin",
    "Inélus",
    "Inelus",
    "Judelin Inélus Portfolio",
    "Judelin Inelus Portfolio",
    "Full-Stack Software Developer",
    "Full-Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "NestJS Developer",
    "TypeScript Developer",
    "PostgreSQL",
    "Web Developer Brazil",
    "Desenvolvedor Full-Stack",
    "Erechim RS Developer"
  ],
  creator: "Judelin Inélus",
  publisher: "Judelin Inélus",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Judelin Inélus • Full-Stack Software Developer",
    description:
      "Full-Stack Software Developer with 3+ years of experience building production web applications across frontend and backend (React, Next.js, NestJS, TypeScript, PostgreSQL).",
    url: siteUrl,
    siteName: "Judelin Inélus Portfolio",
    images: [
      {
        url: "/assets/profil-2.jpg",
        width: 900,
        height: 600,
        alt: "Judelin Inélus - Full-Stack Software Developer",
      },
    ],
    locale: "en_US",
    type: "profile",
    firstName: "Judelin",
    lastName: "Inélus",
    username: "jinelus",
    gender: "male",
  },
  twitter: {
    card: "summary_large_image",
    title: "Judelin Inélus • Full-Stack Software Developer",
    description:
      "Full-Stack Software Developer with 3+ years of experience building production web applications across frontend and backend (React, Next.js, NestJS, TypeScript, PostgreSQL).",
    images: ["/assets/profil-2.jpg"],
    creator: "@jinelus",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/assets/profil-1.png",
  },
  category: "technology",
};

const Exo2 = Exo_2({
  subsets: ["latin"],
  variable: "--font-caption",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Judelin Inélus",
      alternateName: [
        "Judelin Inelus",
        "Judelin INÉLUS",
        "jinelus",
        "Inélus Judelin",
        "Inelus Judelin",
      ],
      url: siteUrl,
      image: `${siteUrl}/assets/profil-2.jpg`,
      jobTitle: "Full-Stack Software Developer",
      description:
        "Full-Stack Software Developer with 3+ years of experience building production web applications across frontend and backend (React, Next.js, NestJS, TypeScript, PostgreSQL).",
      worksFor: {
        "@type": "Organization",
        name: "Fábrica",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Erechim",
          addressRegion: "RS",
          addressCountry: "BR",
        },
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universidade Regional Integrada do Alto Uruguai e das Missões (URI)",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Erechim",
        addressRegion: "RS",
        addressCountry: "BR",
      },
      email: "mailto:inelusjudelin01@gmail.com",
      sameAs: [
        "https://www.linkedin.com/in/judelininelus",
        "https://github.com/jinelus",
      ],
      knowsLanguage: [
        {
          "@type": "Language",
          name: "Portuguese",
        },
        {
          "@type": "Language",
          name: "French",
        },
        {
          "@type": "Language",
          name: "English",
        },
      ],
      knowsAbout: [
        "Full-Stack Development",
        "Software Engineering",
        "React",
        "Next.js",
        "NestJS",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "Drizzle ORM",
        "Docker",
        "Redis",
        "REST APIs",
        "GraphQL",
        "Kubernetes",
        "AI Driven Development",
        "Tailwind CSS",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Judelin Inélus Portfolio",
      description: "Official portfolio of Judelin Inélus, Full-Stack Software Developer.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Judelin Inélus • Profile",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        GeistSans.variable,
        Exo2.variable,
        GeistMono.variable,
        "font-sans relative overflow-x-hidden bg-background text-foreground scroll-smooth"
      )}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
