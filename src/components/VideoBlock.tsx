import { Reveal } from "./motion";
import { Eyebrow, Icon } from "./primitives";

/**
 * Demo walkthrough slot. Accepts an .mp4 path (self-hosted) or any embeddable
 * URL (YouTube/Vimeo/Loom embed link). Shows a styled placeholder when empty.
 */
export function VideoBlock({ url, title, poster }: { url?: string; title: string; poster?: string }) {
  const isFile = url && /\.(mp4|webm)$/i.test(url);
  return (
    <section aria-labelledby="demo-heading" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <Eyebrow>Demo</Eyebrow>
          <h2 id="demo-heading" className="mb-8 font-display text-3xl font-bold tracking-tight text-strong md:text-4xl">
            Walkthrough
          </h2>
          <div className="card relative aspect-video overflow-hidden rounded-[2rem] border border-line bg-surface-2">
            {isFile ? (
              <video
                src={url}
                poster={poster}
                aria-label={`${title}: demo walkthrough`}
                controls
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : url ? (
              <iframe
                src={url}
                title={`${title}: demo walkthrough`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <div className="group flex h-full flex-col items-center justify-center gap-5 bg-grid">
                <span className="relative grid size-20 place-items-center rounded-full bg-accent-deep text-white shadow-[0_0_40px_rgba(255,31,61,0.45)] md:size-24">
                  <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-accent/30" />
                  <Icon name="play" className="relative ml-1 size-8" />
                </span>
                <p className="text-sm uppercase tracking-[0.2em] text-muted">Demo walkthrough coming soon</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
