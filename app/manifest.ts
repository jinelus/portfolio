import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Judelin Inélus • Full-Stack Software Developer",
    short_name: "Judelin Inélus",
    description:
      "Official portfolio of Judelin Inélus, Full-Stack Software Developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/assets/profil-1.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/assets/profil-1.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
