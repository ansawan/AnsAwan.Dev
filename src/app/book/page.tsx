import Image from "next/image";
import { BookButtons } from "@/components/BookButtons";
import { BookCover } from "@/components/BookCover";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { Counter, Reveal, ScrollZoom, Stagger, StaggerItem } from "@/components/motion";
import { AccentText, ArrowLink, ButtonLink, Container, Eyebrow, Icon, SectionHeading } from "@/components/primitives";
import { GITHUB_URL, book, bookOgImage } from "@/data/book";
import { profile } from "@/data/content";
import { bookSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: book.seo.title,
  description: book.seo.description,
  path: "/book",
  image: bookOgImage,
});

const section = "relative isolate py-20 md:py-28";
const cardCls = "card rounded-3xl border border-line bg-surface";

export default function BookPage() {
  return (
    <>
      <JsonLd data={bookSchema} />

      {/* 1. Hero */}
      <section aria-labelledby="book-heading" className="relative isolate overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-30%] h-[680px] w-[680px] -translate-x-1/2 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.28)_0%,rgba(225,6,0,0.08)_40%,transparent_70%)] blur-2xl lg:left-[72%]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        </div>
        <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <Eyebrow>{book.eyebrow}</Eyebrow>
            <h1
              id="book-heading"
              className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-strong sm:text-6xl lg:text-7xl"
            >
              {book.title}
            </h1>
            <p className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              <AccentText text={`*${book.subtitle}*`} />
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{book.oneLiner}</p>
            <BookButtons className="mt-9" />
            <p className="mt-5 text-sm text-muted">{book.smallLine}</p>
          </Reveal>

          {/* On phones the cover sits above the text */}
          <div className="relative order-first mx-auto w-[min(62vw,280px)] sm:w-[300px] lg:order-last lg:w-[min(100%,380px)]">
            <div
              aria-hidden
              className="absolute -inset-10 -z-10 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.38),transparent_65%)] blur-2xl"
            />
            <BookCover priority sizes="(min-width: 1024px) 380px, 300px" className="w-full" />
          </div>
        </Container>
      </section>

      {/* 2. Stats */}
      <section aria-label="The book in numbers" className="relative isolate pb-12 md:pb-16">
        <Container>
          <ScrollZoom>
            <div className="card card-featured overflow-hidden rounded-[2rem] border border-line bg-line">
              <dl className="grid grid-cols-2 gap-px lg:grid-cols-5">
                {book.stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex flex-col gap-1 bg-surface p-6 md:p-8 ${i === book.stats.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
                  >
                    <dt className="order-2 text-sm text-muted">{s.label}</dt>
                    <dd className="font-display text-4xl font-bold tracking-tight text-strong md:text-5xl">
                      {s.value !== undefined ? <Counter value={s.value} /> : s.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </ScrollZoom>
        </Container>
      </section>

      {/* 3. What you will be able to build */}
      <section aria-labelledby="build-heading" className={section}>
        <SectionBackdrop variant="beams" />
        <Container>
          <SectionHeading id="build-heading" eyebrow="Outcomes" title="What you will be able to *build*" />
          <Stagger as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {book.build.map((b) => (
              <StaggerItem
                as="li"
                key={b.lead}
                lift
                className={`${cardCls} group p-7 transition-colors duration-300 hover:border-accent/50`}
              >
                <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent-deep group-hover:text-white">
                  <Icon name={b.icon} className="size-6" />
                </span>
                <p className="mt-6 text-lg leading-relaxed text-muted">
                  <strong className="font-display font-bold text-strong">{b.lead}</strong> {b.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 4. Who it is for */}
      <section aria-labelledby="who-heading" className={section}>
        <SectionBackdrop variant="aurora" />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <SectionHeading id="who-heading" eyebrow="Audience" title="Who it is *for*" />
          </div>
          <div>
            <Stagger as="ul" className="space-y-4">
              {book.audience.map((a) => (
                <StaggerItem
                  as="li"
                  key={a}
                  className={`${cardCls} flex gap-4 p-5 text-lg leading-relaxed text-paper md:p-6`}
                >
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <Icon name="check" className="size-4" />
                  </span>
                  {a}
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal>
              <p className="card card-featured mt-6 rounded-2xl border border-accent/60 bg-accent/[0.08] p-5 leading-relaxed text-muted light:bg-soft md:p-6">
                <strong className="font-display font-bold text-strong">{book.notNeeded.label}</strong>{" "}
                {book.notNeeded.text}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 5. What is inside */}
      <section aria-labelledby="inside-heading" className={section}>
        <SectionBackdrop variant="grid" />
        <Container>
          <SectionHeading id="inside-heading" eyebrow="Contents" title="What is *inside* (12 parts)" />
          <Stagger as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {book.parts.map((p, i) => (
              <StaggerItem
                as="li"
                key={p}
                className={`${cardCls} flex items-start gap-4 p-5 transition-colors duration-300 hover:border-accent/50`}
              >
                <span aria-hidden className="font-display text-2xl font-bold tabular-nums text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-1 font-display text-lg font-semibold leading-snug tracking-tight text-strong">
                  <span className="sr-only">Part {i + 1}: </span>
                  {p}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 6. Capstone projects */}
      <section aria-labelledby="capstone-heading" className={section}>
        <SectionBackdrop variant="spotlight" />
        <Container>
          <SectionHeading id="capstone-heading" eyebrow="Capstones" title="5 capstone *projects*" />
          <Stagger as="ol" className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {book.capstones.map((c, i) => (
              <StaggerItem
                as="li"
                key={c.title}
                lift
                className={`${cardCls} group p-7 transition-colors duration-300 hover:border-accent/50 ${
                  i < 3 ? "lg:col-span-2" : "lg:col-span-3"
                } ${i === 4 ? "md:col-span-2" : ""}`}
              >
                <span aria-hidden className="font-display text-sm font-bold tracking-[0.2em] text-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-strong">
                  <span className="sr-only">Capstone {i + 1}: </span>
                  {c.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted first-letter:uppercase">{c.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 7. How every chapter works */}
      <section aria-labelledby="chapter-heading" className={section}>
        <SectionBackdrop variant="beams" />
        <Container>
          <SectionHeading id="chapter-heading" eyebrow="Method" title="How every chapter *works*" />
          <Stagger as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {book.chapterFlow.map((c, i) => (
              <StaggerItem as="li" key={c} className={`${cardCls} p-6`}>
                <span
                  aria-hidden
                  className="grid size-9 place-items-center rounded-full border border-accent font-display text-sm font-bold text-accent"
                >
                  {i + 1}
                </span>
                <p className="mt-5 leading-relaxed text-paper">
                  <span className="sr-only">Step {i + 1}: </span>
                  {c}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 8. Free companion code */}
      <section aria-labelledby="code-heading" className={section}>
        <SectionBackdrop variant="rings" />
        <Container>
          <SectionHeading id="code-heading" eyebrow="Code" title="Free companion *code*" />
          <Reveal>
            <div className="card card-featured flex flex-col gap-8 rounded-[2rem] border border-line bg-surface p-7 md:flex-row md:items-center md:justify-between md:p-10">
              <div className="flex gap-5">
                <span className="hidden size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent sm:grid">
                  <Icon name="github" className="size-6" />
                </span>
                <p className="max-w-2xl text-lg leading-relaxed text-muted">{book.code.text}</p>
              </div>
              <ButtonLink href={GITHUB_URL} variant="ghost" icon="external" className="shrink-0">
                {book.code.button}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 9. About the author */}
      <section aria-labelledby="author-heading" className={section}>
        <SectionBackdrop variant="grid" />
        <Container>
          <SectionHeading id="author-heading" eyebrow="Author" title="About the *author*" />
          <Reveal>
            <div className={`${cardCls} flex flex-col gap-6 p-7 sm:flex-row sm:items-center md:p-10`}>
              {profile.avatar && (
                <>
                  <Image
                    src={profile.avatar}
                    alt={`Photo of ${profile.name}`}
                    width={88}
                    height={88}
                    loading="lazy"
                    className="size-22 shrink-0 rounded-full object-cover ring-2 ring-accent/60 light:hidden"
                  />
                  <Image
                    src={profile.avatarLight}
                    alt={`Photo of ${profile.name}`}
                    width={88}
                    height={88}
                    loading="lazy"
                    data-theme-photo
                    className="hidden size-22 shrink-0 rounded-full bg-accent-deep object-cover ring-2 ring-accent/60 light:block"
                  />
                </>
              )}
              <div>
                <p className="max-w-2xl text-lg leading-relaxed text-muted">{book.author}</p>
                <div className="mt-4">
                  <ArrowLink href="/about" className="min-h-11">
                    More about me
                  </ArrowLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 10. FAQ */}
      <section aria-labelledby="faq-heading" className={section}>
        <SectionBackdrop variant="spotlight" />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <div className="self-start lg:sticky lg:top-28">
            <SectionHeading id="faq-heading" eyebrow="Questions" title="*FAQ*" />
          </div>
          <Faq items={book.faq} />
        </Container>
      </section>

      {/* 11. Updates and errata */}
      <section aria-labelledby="updates-heading" className={section}>
        <Container>
          <SectionHeading id="updates-heading" eyebrow="Updates" title="Updates and *errata*" />
          <Reveal>
            <ul className={`${cardCls} divide-y divide-line`}>
              {book.updates.map((u) => (
                <li key={u} className="flex gap-4 p-5 text-lg text-paper md:px-8">
                  <span aria-hidden className="mt-3 size-2 shrink-0 rounded-full bg-accent" />
                  {u}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* 12. Final call to action */}
      <section aria-labelledby="book-cta-heading" className="relative isolate overflow-hidden py-24 md:py-32">
        <SectionBackdrop variant="rings" />
        <div
          aria-hidden
          className="absolute bottom-[-40%] left-1/2 -z-10 size-[900px] -translate-x-1/2 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.28),transparent_60%)] blur-2xl"
        />
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
          <BookCover small sizes="200px" className="w-[170px] md:w-[200px]" />
          <h2
            id="book-cta-heading"
            className="mt-10 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-strong sm:text-5xl"
          >
            {book.title}
          </h2>
          <p className="mt-3 font-display text-xl font-semibold sm:text-2xl">
            <AccentText text={`*${book.subtitle}*`} />
          </p>
          <BookButtons className="mt-9 justify-center" />
          <p className="mt-5 text-sm text-muted">{book.smallLine}</p>
        </Reveal>
      </section>
    </>
  );
}
