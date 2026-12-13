import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mambatti Technologies",
    short_name: "Mambatti",
    description: "Discover. Develop. Deliver. Technology solutions for growing businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#07111f",
    theme_color: "#07111f",
    icons: [
      {
        src: "/images/mambatti-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
