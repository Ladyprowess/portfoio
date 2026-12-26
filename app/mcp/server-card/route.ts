// The MCP Server Card of the site's tool server (app/api/mcp/route.ts), so MCP clients and the TensorPass app
// can find it with nothing to set up. Built from the request's own origin, so a dev server names itself.
export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({
    $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
    name: 'ladyprowess.com/work',
    title: 'Lady Prowess portfolio',
    version: '1.0.0',
    description: 'Search the work, services, profile and blog of Ngozi Peace Unegbu (Lady Prowess).',
    remotes: [{ type: 'streamable-http', url: `${origin}/api/mcp` }],
  }, { headers: { 'Content-Type': 'application/mcp-server-card+json' } })
}
