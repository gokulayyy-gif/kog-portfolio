import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brand} · ${site.name}`,
    short_name: site.brand,
    description: site.seoDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#0b0b0b",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
