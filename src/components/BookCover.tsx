import Image from "next/image";
import { book, bookImages } from "@/data/book";

/**
 * The cover with its own width and height, so nothing jumps while it loads.
 * The cover is near-black, so light mode gives it a hard outline and offset
 * shadow like the site's cards. Pass a width through `className`.
 */
export function BookCover({
  small = false,
  priority = false,
  sizes,
  className = "",
}: {
  small?: boolean;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={small ? bookImages.coverSmall : bookImages.cover}
      alt={`Cover of ${book.title}: ${book.subtitle}, by Ans Awan`}
      width={small ? 480 : 900}
      height={small ? 679 : 1273}
      priority={priority}
      sizes={sizes}
      className={`h-auto rounded-md ring-1 ring-white/10 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] light:shadow-[8px_8px_0_#111] light:ring-2 light:ring-[#111] ${className}`}
    />
  );
}
