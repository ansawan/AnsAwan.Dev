import Image from "next/image";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { Reveal } from "@/components/motion";
import { SocialIcons } from "@/components/SocialIcons";
import { AccentText, Container, Icon, type AnyIcon } from "@/components/primitives";
import { contact, pageMeta, profile, site, socials } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pageMeta.contact, path: "/contact" });

const links: { label: string; href: string; icon: AnyIcon; value: string }[] = [
  { label: "LinkedIn", href: socials.linkedin, icon: "linkedin", value: "Connect on LinkedIn" },
  { label: "GitHub", href: socials.github, icon: "github", value: "See the code" },
  { label: "WhatsApp", href: socials.whatsapp, icon: "whatsapp", value: `Chat on WhatsApp · ${profile.phoneDisplay}` },
  { label: "Phone", href: socials.phone, icon: "phone", value: profile.phoneDisplay },
  { label: "Email", href: socials.email, icon: "mail", value: profile.email },
];

export default function ContactPage() {
  const bookingIsExternal = site.bookingUrl.startsWith("http");
  return (
    <>
      <PageHero eyebrow="Contact" title={contact.heading} intro={contact.intro} />

      <section aria-label="Get in touch" className="relative isolate pb-12">
        <SectionBackdrop variant="grid" />
        {/* grid-cols-1: let the column shrink to the screen instead of growing to its longest line */}
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <h2 className="sr-only">Send a message</h2>
            <Suspense>
              <ContactForm />
            </Suspense>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              {bookingIsExternal && (
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-accent/60 bg-accent/[0.08] p-5 transition-all duration-300 hover:-translate-y-0.5 light:border-accent light:bg-soft light:shadow-[0_0_0_2px_#e10600]"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-deep text-white">
                    <Icon name="calendar" />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-strong">Book a call</span>
                    <span className="block text-sm text-muted">Pick a time that suits you</span>
                  </span>
                  <Icon name="external" className="ml-auto size-4 text-accent" />
                </a>
              )}
              <h2 className="sr-only">Other ways to reach me</h2>
              <ul className="flex flex-1 flex-col gap-4">
                {links.map((l) => (
                  <li key={l.label} className="flex-1">
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="card group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent-deep group-hover:text-white">
                        <Icon name={l.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display font-semibold text-strong">{l.label}</span>
                        <span className="block text-sm text-muted wrap-anywhere">{l.value}</span>
                      </span>
                      <Icon
                        name="arrow"
                        className="ml-auto size-4 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-accent"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <SocialIcons only={["x", "instagram", "threads"]} />
              <div className="card flex items-center gap-4 rounded-2xl border border-line bg-surface/80 p-5">
                {profile.avatar && (
                  <>
                    <Image
                      src={profile.avatar}
                      alt={`Photo of ${profile.name}`}
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rounded-full object-cover ring-2 ring-accent/60 light:hidden"
                    />
                    <Image
                      src={profile.avatarLight}
                      alt={`Photo of ${profile.name}`}
                      width={56}
                      height={56}
                      data-theme-photo
                      className="hidden size-14 shrink-0 rounded-full bg-accent-deep object-cover ring-2 ring-accent/60 light:block"
                    />
                  </>
                )}
                <div className="min-w-0 text-sm wrap-anywhere">
                  <p className="font-display text-base font-semibold text-strong">{profile.name}</p>
                  <p className="text-muted">
                    From <span className="text-paper">{profile.origin}</span> · based in{" "}
                    <span className="text-paper">{profile.location}</span>
                  </p>
                  <p className="text-muted">Working with clients worldwide · replies within 24 hours</p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Closing line */}
      <section aria-label="Closing" className="relative isolate overflow-hidden py-28 md:py-40">
        <SectionBackdrop variant="spotlight" />
        <div
          aria-hidden
          className="absolute bottom-[-50%] left-1/2 -z-10 size-[900px] -translate-x-1/2 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.3),transparent_60%)] blur-2xl"
        />
        <Reveal className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-strong sm:text-6xl lg:text-8xl">
            <AccentText text={site.closingLine} />
          </p>
        </Reveal>
      </section>
    </>
  );
}
