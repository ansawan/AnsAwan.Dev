import { socials } from "@/data/content";
import { Icon, type AnyIcon } from "./primitives";

const links: { label: string; href: string; icon: AnyIcon }[] = [
  { label: "LinkedIn", href: socials.linkedin, icon: "linkedin" },
  { label: "GitHub", href: socials.github, icon: "github" },
  { label: "Email", href: socials.email, icon: "mail" },
];

/** Social links pinned to the middle of the right edge on every page. */
export function SocialDock() {
  return (
    <nav
      aria-label="Social links"
      className="fixed right-0 top-1/2 z-40 -translate-y-1/2 rounded-l-2xl border border-r-0 border-line bg-ink/80 p-1.5 shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-2"
    >
      <ul className="flex flex-col gap-1.5 sm:gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              aria-label={l.label}
              title={l.label}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid size-9 place-items-center rounded-xl text-paper transition-colors hover:bg-accent-deep hover:text-white sm:size-10"
            >
              <Icon name={l.icon} className="size-4 sm:size-[18px]" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
