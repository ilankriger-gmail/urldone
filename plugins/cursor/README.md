# UrlDone for Cursor

The check your coding agent runs before it says done. When someone says **use urldone**, call `check_url` on the preview/staging/prod URL before reporting done.

This plugin:

- Connects MCP at `https://urldone.dev/mcp`
- Applies the UrlDone rule and skill
- Registers a **stop** hook (`loop_limit: 1`) that reminds once if visible work changed and `check_url` has not returned pass this session. It never hard-loops.

## Install

Copy this folder into a Cursor plugin marketplace repo, or load it as a local plugin. Project-level alternative (no plugin):

1. Copy [`mcp.json`](./mcp.json) into `.cursor/mcp.json` (merge `mcpServers.urldone`).
2. Copy [`rules/urldone.mdc`](./rules/urldone.mdc) into `.cursor/rules/urldone.mdc`.
3. Optional stop hook: merge [`hooks/hooks.json`](./hooks/hooks.json) into `.cursor/hooks.json` and copy `hooks/urldone-hook.mjs` next to it (change `${CURSOR_PLUGIN_ROOT}` to `.cursor`).

First MCP call may run `create_account`. Persist `api_key`.

Docs: https://urldone.dev/install
