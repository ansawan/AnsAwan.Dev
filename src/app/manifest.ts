import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ans Awan",
    short_name: "ansawan.dev",
    start_url: "/",
    display: "browser",
    theme_color: "#0a0a0a",
    background_color: "#0a0a0a",
    icons: [
      { src: "/logo/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/logo/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
