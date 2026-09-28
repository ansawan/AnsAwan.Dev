import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/primitives";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="This page *took the day off.*"
      intro="The page you're looking for doesn't exist or has moved. Everything else is still running."
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/projects" variant="ghost">
          See projects
        </ButtonLink>
      </div>
    </PageHero>
  );
}
