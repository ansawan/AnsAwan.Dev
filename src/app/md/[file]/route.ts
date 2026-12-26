import { pageMeta, projects } from "@/data/content";
import {
  aboutMd,
  agentDoc,
  contactMd,
  faqMd,
  projectMd,
  projectsMd,
  servicesMd,
  skillsMd,
  termsMd,
} from "@/lib/agent-doc";

/**
 * A Markdown copy of each page. public/.htaccess serves these at the page's own
 * URL when a request asks for `Accept: text/markdown`.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

const pages: Record<string, () => string> = {
  "home.md": agentDoc,
  "about.md": () => [`# ${pageMeta.about.title}`, aboutMd(), skillsMd()].join("\n\n"),
  "services.md": () => [`# ${pageMeta.services.title}`, servicesMd(), faqMd()].join("\n\n"),
  "projects.md": () => [`# ${pageMeta.projects.title}`, projectsMd()].join("\n\n"),
  "contact.md": () => [`# ${pageMeta.contact.title}`, contactMd()].join("\n\n"),
  "terms.md": termsMd,
  ...Object.fromEntries(projects.map((p) => [`projects-${p.slug}.md`, () => projectMd(p)])),
};

export function generateStaticParams() {
  return Object.keys(pages).map((file) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return new Response(`${pages[file]()}\n`, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
