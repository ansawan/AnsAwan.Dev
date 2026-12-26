import Image from "next/image";
import type { Project } from "@/data/content";
import { Reveal } from "./motion";
import { Container } from "./primitives";

/** Screenshot grid on a project page: one column on phones, two from tablet up. */
export function ProjectGallery({ images }: { images: NonNullable<Project["gallery"]> }) {
  return (
    <section aria-label="Screenshots" className="pb-8">
      <Container>
        <Reveal>
          <ul className="grid gap-4 md:grid-cols-2">
            {images.map((img) => (
              <li
                key={img.src}
                className="card relative aspect-video overflow-hidden rounded-2xl border border-line bg-surface-2"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw"
                  // Small files near the top of the page; the first can be the largest paint
                  loading="eager"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
