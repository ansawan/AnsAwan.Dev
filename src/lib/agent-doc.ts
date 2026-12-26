import { book, GITHUB_URL, SAMPLE_URL } from "@/data/book";
import { about, contact, faq, profile, projects, services, site, skillGroups, socials, terms } from "@/data/content";
import { plain } from "@/components/primitives";

/**
 * The site as Markdown, for AI assistants. It feeds /agent.md, /llms.txt, the
 * Markdown copy of each page (/md/*) and the MCP tools. Everything comes from
 * content.ts, so it never drifts from the pages.
 */

export type Project = (typeof projects)[number];

const page = (path: string) => `${site.url}${path}`;

export const aboutMd = () => `## About\n${about.paragraphs.map(plain).join("\n\n")}`;

export const servicesMd = () => `## Services
${services.packages
  .map(
    (s) => `### ${s.title}
${s.description}
- Ideal for: ${s.idealFor}
- Typical timeline: ${s.timeline}
- Includes: ${s.includes.join("; ")}`,
  )
  .join("\n\n")}`;

export const projectsMd = () => `## Projects
${projects
  .map(
    (p) => `### [${p.title}](${page(`/projects/${p.slug}/`)})${p.concept ? " (concept / demo)" : ""}
${p.hook}
- Technologies: ${p.tags.join(", ")}${p.githubUrl ? `\n- Code: ${p.githubUrl}` : ""}`,
  )
  .join("\n\n")}`;

export const projectMd = (p: Project) => `# ${p.title}${p.concept ? " (concept / demo)" : ""}

> ${p.hook}

## The problem
${p.problem}

## The solution
${p.solution}

${p.features.map((f) => `- ${f}`).join("\n")}

## The result
${p.result}

- Technologies: ${p.tags.join(", ")}${p.githubUrl ? `\n- Code: ${p.githubUrl}` : ""}
- Page: ${page(`/projects/${p.slug}/`)}`;

export const skillsMd = () => `## Skills and tools
${skillGroups.map((g) => `- ${g.title}: ${g.items.join(", ")}`).join("\n")}`;

export const faqMd = () => `## Frequently asked questions
${faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`;

export const contactMd = () => `## Contact
${contact.intro}
- Contact form: ${page("/contact/")}
- Email: ${profile.email}
- Phone / WhatsApp: ${profile.phoneDisplay}
- LinkedIn: ${socials.linkedin}
- GitHub: ${socials.github}
- X: ${socials.x}
- Instagram: ${socials.instagram}
- Threads: ${socials.threads}`;

export const bookMd = () => `## Book
### [${book.title}: ${book.subtitle}](${page("/book/")})
${book.oneLiner}
- ${book.edition}, PDF + EPUB, ${book.pages} pages
- Free sample (PDF): ${page(SAMPLE_URL)}
- Free companion code: ${GITHUB_URL}`;

export const termsMd = () => `# Terms of use

Last updated: ${terms.updated}

${terms.sections.map((s) => `## ${s.title}\n${s.text}`).join("\n\n")}`;

export const introMd = () => `# ${profile.name}: ${profile.role}

> ${site.description}

${about.intro}

Website: ${page("/")}`;

const pagesMd = () => `## Pages
- [Home](${page("/")})
- [About](${page("/about/")})
- [Projects](${page("/projects/")})
- [Services](${page("/services/")})
- [Book](${page("/book/")})
- [Contact](${page("/contact/")})
- [Terms](${page("/terms/")})

## For AI agents
- [MCP server card](${page("/.well-known/mcp/server-card.json")}): read-only tools at ${page("/mcp")}
- Request any page with \`Accept: text/markdown\` to get it as Markdown`;

export const agentDoc = () =>
  [introMd(), aboutMd(), servicesMd(), projectsMd(), bookMd(), skillsMd(), faqMd(), contactMd(), pagesMd()].join("\n\n") + "\n";
