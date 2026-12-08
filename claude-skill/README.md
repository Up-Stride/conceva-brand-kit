# For Claude: the conceva-posts skill

Lets Claude make Conceva posts straight into the Figma file through the Figma MCP server.

1. Open the Figma file (anyone with the link can view). To build posts, duplicate it into your own drafts and use your copy's fileKey, or ask Tom for edit access to the original.
2. Connect the official Figma MCP server in Claude (Claude Code: add the Figma plugin, or `claude mcp add` the Figma remote server; Claude desktop: Settings → Connectors → Figma), and sign in with the Figma account Tom invited.
3. Copy the `conceva-posts` folder into `~/.claude/skills/` (Claude Code), or upload it as a skill in Claude (Settings → Capabilities → Skills).
4. Keep this brand kit folder handy and point Claude at `message/message.md` for what to say, `FIRST-NINE.md` for the first nine posts and `IMAGE-DIRECTION.md` for photography.
5. Try: "Using the conceva-posts skill, make three variations of post 05 on a new page called Ben · drafts."
