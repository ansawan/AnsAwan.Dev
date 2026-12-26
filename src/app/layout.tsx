import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Depth3D } from "@/components/Depth3D";
import { SocialDock } from "@/components/SocialDock";
import { ThemeToggle } from "@/components/ThemeToggle";
import { WebMcp } from "@/components/WebMcp";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/content";
import { siteSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
    images: [ogImage],
  },
  icons: {
    icon: [
      { url: "/logo/favicon.svg", type: "image/svg+xml" },
      { url: "/logo/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/logo/apple-touch-icon.png",
  },
  twitter: {
    card: "summary_large_image",
    site: "@ansawandev",
    creator: "@ansawandev",
    title: site.title,
    description: site.description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0c0b0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The head script may set data-theme before React loads
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent-deep focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Depth3D />
          <SocialDock />
          {/* Floating light/dark switch, bottom right on every page */}
          <ThemeToggle className="fixed bottom-4 right-4 z-40 grid !size-12 bg-ink/80 shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-xl light:shadow-[0_8px_24px_rgba(17,17,17,0.18)]" />
          <Footer />
        </Providers>
        <WebMcp />
        <JsonLd data={siteSchema} />
      </body>
    </html>
  );
}
