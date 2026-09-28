import type { NextConfig } from "next";

/**
 * Static export for shared hosting (Hostinger): `npm run build` writes the
 * whole site to /out as plain HTML/CSS/JS. Upload the contents of /out to
 * public_html. The contact form posts to /send.php (see public/send.php).
 */
const nextConfig: NextConfig = {
  output: "export",
  // /about -> /about/index.html, which Apache/LiteSpeed serve with no rewrites
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // No image server on static hosting; images in /public are already sized for the web
    unoptimized: true,
  },
};

export default nextConfig;
