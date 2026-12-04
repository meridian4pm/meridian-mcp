# Installing the Meridian MCP server

Meridian's MCP server is hosted. There is nothing to clone, build or run.

- Server address: `https://www.meridian4pm.com/api/mcp` (use the `www` host exactly; the bare domain
  redirects, and MCP clients do not follow a redirect on a POST).
- Transport: Streamable HTTP.
- Sign-in: OAuth 2.1 with PKCE and dynamic client registration. There is no client ID or API key to
  configure. The user signs in to Meridian in the browser and approves the connection.

## Cline

Cline CLI (OAuth):

```
cline mcp add meridian https://www.meridian4pm.com/api/mcp --transport http --yes
```

Then open `cline mcp`, pick `meridian` and choose **Authorize OAuth**.

Cline extension: open MCP Servers, then Remote Servers, and add:

- Server Name: `meridian`
- Server URL: `https://www.meridian4pm.com/api/mcp`
- Transport Type: Streamable HTTP

If the extension cannot sign in with OAuth, ask the user to create a personal access token in
Meridian (Settings, Integrations, MCP Server) and add it as a header. Never invent or guess a token.

```json
{
  "mcpServers": {
    "meridian": {
      "type": "streamableHttp",
      "url": "https://www.meridian4pm.com/api/mcp",
      "headers": { "Authorization": "Bearer <token from the user>" }
    }
  }
}
```

## Before it works

- The user's Meridian organization is on a paid plan (Professional, Business or Enterprise).
- An organization admin has turned on MCP connections under Settings, Integrations. Writes are a
  separate switch.
- The user's role is not Guest.

Setup steps for other AI apps: https://www.meridian4pm.com/mcp-server
