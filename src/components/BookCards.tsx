import Link from "next/link";
import { BOOK_PATH, GITHUB_URL, book } from "@/data/book";
import { BookCover } from "./BookCover";
import { Stagger, StaggerItem } from "./motion";
import { Container, Icon, SectionHeading } from "./primitives";
import { SectionBackdrop } from "./SectionBackdrop";

const card =
  "card group relative flex w-full gap-5 overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 focus-within:border-accent/60 hover:border-accent/50 md:p-7";
const stretched = "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none";
const cta =
  "mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-paper transition-colors group-hover:text-accent";

/** The book and its free code, shown on /projects below the client work. */
export function BookCards() {
  return (
    <section aria-labelledby="book-code" className="relative isolate py-20 md:py-28">
      <SectionBackdrop variant="spotlight" />
      <Container>
        <SectionHeading id="book-code" eyebrow="Book & code" title="The book and its *code.*" />
        <Stagger className="grid gap-6 md:grid-cols-2">
          <StaggerItem as="article" lift className={`${card} flex-col sm:flex-row`}>
            <BookCover small sizes="128px" className="w-32 shrink-0 self-start" />
            <div className="flex flex-col">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-accent">Book</p>
              <h3 className="font-display text-xl font-bold tracking-tight text-strong md:text-2xl">
                <Link href={BOOK_PATH} className={stretched}>
                  {book.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm font-medium text-paper">{book.subtitle}</p>
              <p className="mt-3 leading-relaxed text-muted">{book.oneLiner}</p>
              <span aria-hidden className={cta}>
                Learn more
                <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </StaggerItem>

          <StaggerItem as="article" lift className={`${card} flex-col`}>
            <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent-deep group-hover:text-white">
              <Icon name="github" className="size-6" />
            </span>
            <div className="flex flex-1 flex-col">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-accent">Code</p>
              <h3 className="font-display text-xl font-bold tracking-tight text-strong md:text-2xl">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={stretched}>
                  Free companion code
                  <span className="sr-only"> (opens GitHub in a new tab)</span>
                </a>
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{book.code.text}</p>
              <span aria-hidden className={`${cta} mt-auto pt-5`}>
                {book.code.button}
                <Icon name="external" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
