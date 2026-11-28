Visible work (any page, UI, route or deploy) is not done until `check_url` on the preview/staging/prod URL returns pass. If it fails, fix and re-check before saying done. When someone says **use urldone**, run that check.

MCP: `claude mcp add --transport http urldone https://urldone.dev/mcp`
