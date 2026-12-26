import Link from "next/link";
import { footer, navLinks, profile, projects, socials } from "@/data/content";
import { LogoFull } from "./Logo";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link href="/" aria-label="ansawan.dev home" className="inline-block text-strong transition-opacity hover:opacity-80">
            <LogoFull className="block h-7" />
          </Link>
          <p className="mt-2 text-muted">{footer.tagline}</p>
          <SocialIcons className="mt-6" />
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-display text-xs font-medium uppercase tracking-[0.2em] text-muted">Pages</h2>
          <ul className="space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-paper/80 transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-display text-xs font-medium uppercase tracking-[0.2em] text-muted">Projects</h2>
          <ul className="space-y-3 text-sm">
            {projects.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="text-paper/80 transition-colors hover:text-accent">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.{" "}
            <Link href="/terms" className="ml-2 underline-offset-4 transition-colors hover:text-accent hover:underline">
              Terms
            </Link>
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 wrap-anywhere">
            <a href={socials.phone} className="transition-colors hover:text-accent">
              {profile.phoneDisplay}
            </a>
            <a href={socials.email} className="transition-colors hover:text-accent">
              {profile.email}
            </a>
            {/* Plain-text site summary for AI assistants (a file, so not a <Link>) */}
            <a href="/agent.md" title="Site summary for AI assistants" className="transition-colors hover:text-accent">
              agent.md
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
