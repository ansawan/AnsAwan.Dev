import { agentDoc } from "@/lib/agent-doc";

// Rendered once at build time (static export)
export const dynamic = "force-static";

export function GET() {
  return new Response(agentDoc(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
