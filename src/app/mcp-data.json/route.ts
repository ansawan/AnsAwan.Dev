import { agentTools } from "@/lib/agent-tools";

// Rendered once at build time (static export). Read by public/mcp.php.
export const dynamic = "force-static";

export function GET() {
  return Response.json({ tools: agentTools() });
}
