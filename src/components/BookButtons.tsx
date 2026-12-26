import { BOOK_BUY_URL, SAMPLE_URL, bookOnSale, bookPrice } from "@/data/book";
import { ButtonLink } from "./primitives";

/** "Get the book" (or "Coming soon" until there is a real link) + the free sample download. */
export function BookButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex w-full flex-col gap-3 sm:w-auto sm:flex-row ${className}`}>
      {bookOnSale ? (
        <ButtonLink href={BOOK_BUY_URL}>{bookPrice ? `Get the book · ${bookPrice}` : "Get the book"}</ButtonLink>
      ) : (
        <ButtonLink href={BOOK_BUY_URL} disabled>
          Coming soon
        </ButtonLink>
      )}
      <ButtonLink href={SAMPLE_URL} download variant="ghost" icon={null}>
        Read a free sample
      </ButtonLink>
    </div>
  );
}
