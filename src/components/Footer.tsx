import Link from "next/link";
import { footer, navLinks, profile, projects, socials } from "@/data/content";
import { Icon, type AnyIcon } from "./primitives";

const social: { label: string; href: string; icon: AnyIcon }[] = [
  { label: "LinkedIn", href: socials.linkedin, icon: "linkedin" },
  { label: "GitHub", href: socials.github, icon: "github" },
  { label: "Email", href: socials.email, icon: "mail" },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">
            {profile.name}
            <span className="text-accent">.</span>
          </Link>
          <p className="mt-2 text-muted">{footer.tagline}</p>
          <ul className="mt-6 flex gap-3">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-11 place-items-center rounded-full border border-line text-paper transition-colors hover:border-accent hover:bg-accent-deep hover:text-white"
                >
                  <Icon name={s.icon} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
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
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>
            <a href={socials.email} className="transition-colors hover:text-accent">
              {profile.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
