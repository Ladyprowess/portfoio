// The domain's AI Catalog: points MCP clients to the Server Card of the site's tool server.
export function GET() {
  return Response.json({
    specVersion: '1.0',
    entries: [{ identifier: 'urn:air:ladyprowess.com:mcp:work', type: 'application/mcp-server-card+json', url: '/mcp/server-card' }],
  }, { headers: { 'Content-Type': 'application/ai-catalog+json' } })
}
