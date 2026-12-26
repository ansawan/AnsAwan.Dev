import { socials } from "@/data/content";
import { Icon, type AnyIcon } from "./primitives";
import { BrandIcon, type BrandName } from "./SocialIcons";

const links: { label: string; href: string; icon: AnyIcon | BrandName; title?: string; className?: string }[] = [
  {
    label: "Chat on WhatsApp",
    href: socials.whatsapp,
    icon: "whatsapp",
    className: "bg-[#25D366] text-white hover:bg-[#1ebe5b] light:text-[#111] light:hover:text-[#111]",
  },
  { label: "LinkedIn", href: socials.linkedin, icon: "linkedin" },
  { label: "GitHub", href: socials.github, icon: "github" },
  { label: "Ans Awan on X", href: socials.x, icon: "x", title: "@ansawandev" },
  { label: "Ans Awan on Instagram", href: socials.instagram, icon: "instagram", title: "@from.ansawan" },
  { label: "Ans Awan on Threads", href: socials.threads, icon: "threads", title: "@ansawan.dev" },
  { label: "Email", href: socials.email, icon: "mail" },
];

/** Social links pinned to the middle of the right edge on every page (WhatsApp only on phones). */
export function SocialDock() {
  return (
    <nav
      aria-label="Social links"
      className="fixed right-0 top-1/2 z-40 -translate-y-1/2 rounded-l-2xl border border-r-0 border-line bg-ink/80 p-1.5 shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-xl light:shadow-[0_8px_24px_rgba(17,17,17,0.10)] sm:p-2"
    >
      <ul className="flex flex-col gap-1.5 sm:gap-2">
        {links.map((l) => (
          // Phones only get WhatsApp, so the bar doesn't cover page content
          <li key={l.label} className={l.icon === "whatsapp" ? "" : "hidden sm:block"}>
            <a
              href={l.href}
              aria-label={l.label}
              title={l.title ?? l.label}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "me noopener noreferrer" } : {})}
              className={`grid size-9 place-items-center rounded-xl transition-colors sm:size-10 ${
                l.className ?? "text-paper hover:bg-accent-deep hover:text-white"
              }`}
            >
              {l.icon === "x" || l.icon === "instagram" || l.icon === "threads" ? (
                <BrandIcon name={l.icon} className="size-4 sm:size-[18px]" />
              ) : (
                <Icon name={l.icon} className="size-4 sm:size-[18px]" />
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
