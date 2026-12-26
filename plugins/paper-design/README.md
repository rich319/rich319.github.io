# Paper design

Connects DeepSeek Harness to [Paper](https://paper.design)'s hosted design MCP server at `https://mcp.paper.design`.

## Use

1. Open **Plugins** and select **Paper design**.
2. Choose **Connect Paper** in the Paper account section.
3. Finish signing in to Paper in the browser on this computer. Leave the browser tab open until the connection completes.

After sign-in, the `paper` server exposes Paper's read and write design tools as `mcp__paper__<tool>` names. Tools load on demand: an agent sees the catalog and loads only the tools a task needs, then can inspect the open Paper design, create and edit content, and work with files available to the signed-in Paper account. The connector remains available in a new session while the plugin is enabled.

## Connection details

- The plugin registers `https://mcp.paper.design` as the `paper` server with OAuth using the stable credential record `mcp-client/paper`.
- The server connects when a valid Paper grant exists. A missing, expired, or rejected grant appears as a sign-in prompt in the account section; retrying the connection does not create a new OAuth grant.
- Remote MCP works without Paper Desktop running. This plugin does not configure Paper's local MCP server, so avoid adding a second `paper` server.
- Disabling or uninstalling the plugin removes the server and its tools from the profile; the saved sign-in is removed with **Sign out** in the Paper account section.
- Paper can read and modify design files. Grant access only to the Paper account and files you want agents to work with, and review tool calls before allowing writes.

## Development

The bundle is a Host-only DSH plugin. Its manifest exports `./locale/*.json` and `./icon` for the Plugins page, while `index.js` registers the OAuth server with `ctx.mcpManager` and its account with `ctx.mcpAccounts`.
