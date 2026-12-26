import { projects } from "@/data/content";
import { aboutMd, contactMd, faqMd, introMd, projectMd, projectsMd, servicesMd, skillsMd } from "./agent-doc";

/**
 * Read-only tools offered to AI agents, both in the browser (WebMCP) and by the
 * MCP server (public/mcp.php). A tool with `answers` takes a `slug` argument.
 */
export type AgentTool = {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties?: Record<string, { type: "string"; description: string; enum?: string[] }>;
    required?: string[];
    additionalProperties: false;
  };
  text?: string;
  answers?: Record<string, string>;
};

const noInput: AgentTool["inputSchema"] = { type: "object", additionalProperties: false };

export const agentTools = (): AgentTool[] => [
  {
    name: "get_about",
    description: "Who Ans Awan is, what they build, and the skills and tools they use.",
    inputSchema: noInput,
    text: [introMd(), aboutMd(), skillsMd()].join("\n\n"),
  },
  {
    name: "list_services",
    description: "The services Ans Awan offers, with what each includes and its typical timeline.",
    inputSchema: noInput,
    text: servicesMd(),
  },
  {
    name: "list_projects",
    description: "All projects and case studies, with the technologies used and a link to each.",
    inputSchema: noInput,
    text: projectsMd(),
  },
  {
    name: "get_project",
    description: "The full case study for one project: problem, solution and result.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Project identifier", enum: projects.map((p) => p.slug) },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    answers: Object.fromEntries(projects.map((p) => [p.slug, projectMd(p)])),
  },
  {
    name: "get_faq",
    description: "Answers to common questions about timelines, pricing terms, data safety and support.",
    inputSchema: noInput,
    text: faqMd(),
  },
  {
    name: "get_contact",
    description: "How to contact Ans Awan about a project.",
    inputSchema: noInput,
    text: contactMd(),
  },
];
