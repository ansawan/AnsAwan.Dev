"use client";

import { useEffect } from "react";
import { contact } from "@/data/content";
import { agentTools } from "@/lib/agent-tools";

type Args = Record<string, unknown>;
type ModelContext = {
  registerTool: (
    tool: { name: string; description: string; inputSchema: object; execute: (args?: Args) => Promise<object> },
    options?: { signal: AbortSignal },
  ) => unknown;
};

const reply = (text: string, isError = false) => ({ content: [{ type: "text", text }], isError });

/** Offers the site's tools to AI agents running in the browser (WebMCP). Does nothing elsewhere. */
export function WebMcp() {
  useEffect(() => {
    // Current spec: document.modelContext. Older Chrome builds: navigator.modelContext.
    const modelContext =
      (document as Document & { modelContext?: ModelContext }).modelContext ??
      (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!modelContext?.registerTool) return;

    const controller = new AbortController();
    const register: ModelContext["registerTool"] = (tool) => {
      // One tool failing to register must not break the page or the others
      try {
        Promise.resolve(modelContext.registerTool(tool, { signal: controller.signal })).catch(() => {});
      } catch {}
    };

    for (const { name, description, inputSchema, text, answers } of agentTools()) {
      register({
        name,
        description,
        inputSchema,
        execute: async (args) => {
          if (!answers) return reply(text ?? "");
          const slug = String(args?.slug ?? "");
          return Object.hasOwn(answers, slug) ? reply(answers[slug]) : reply(`Unknown project: ${slug}`, true);
        },
      });
    }

    register({
      name: "open_contact_form",
      description: "Opens the contact form, optionally with a service already selected. It does not send anything.",
      inputSchema: {
        type: "object",
        properties: { service: { type: "string", enum: contact.projectTypes, description: "Service to preselect" } },
        additionalProperties: false,
      },
      execute: async (args) => {
        const i = contact.projectTypes.indexOf(String(args?.service ?? ""));
        // Let the reply reach the agent before the page unloads
        setTimeout(() => window.location.assign(i >= 0 ? `/contact/?type=${i}` : "/contact/"), 100);
        return reply("Opening the contact form. The visitor fills it in and sends it.");
      },
    });

    return () => controller.abort();
  }, []);

  return null;
}
