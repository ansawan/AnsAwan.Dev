import { BOOK_PATH, book } from "@/data/book";
import { BookCover } from "./BookCover";
import { Reveal, ScrollZoom } from "./motion";
import { AccentText, ArrowLink, Container, Eyebrow } from "./primitives";
import { SectionBackdrop } from "./SectionBackdrop";

/** "My book" section on the Home page. */
export function BookTeaser() {
  return (
    <section aria-labelledby="my-book" className="relative isolate py-24 md:py-32">
      <SectionBackdrop variant="grid" />
      <Container>
        <ScrollZoom>
          <Reveal>
            <div className="card card-featured relative isolate grid items-center gap-8 overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-8 md:grid-cols-[auto_1fr] md:gap-12 md:p-12">
              <div
                aria-hidden
                className="absolute -left-24 top-1/2 -z-10 size-[420px] -translate-y-1/2 animate-glow rounded-full glow bg-[radial-gradient(circle,rgba(255,31,61,0.3),transparent_65%)] blur-2xl"
              />
              <BookCover small sizes="(min-width: 768px) 200px, 160px" className="mx-auto w-40 md:w-[200px]" />
              <div>
                <Eyebrow>My book</Eyebrow>
                <h2
                  id="my-book"
                  className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-strong sm:text-4xl md:text-5xl"
                >
                  {book.title}
                  <span className="mt-2 block text-xl sm:text-2xl md:text-3xl">
                    <AccentText text={`*${book.subtitle}*`} />
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{book.oneLiner}</p>
                <div className="mt-7">
                  <ArrowLink href={BOOK_PATH} className="min-h-11">
                    Learn more
                  </ArrowLink>
                </div>
              </div>
            </div>
          </Reveal>
        </ScrollZoom>
      </Container>
    </section>
  );
}
