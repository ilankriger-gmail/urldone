# UrlDone for Claude Code

The check your coding agent runs before it says done. When someone says **use urldone**, call `check_url` on the preview/staging/prod URL before reporting done.

This plugin:

- Connects MCP at `https://urldone.dev/mcp`
- Loads the UrlDone skill
- Registers a **Stop** hook that reminds you once if visible work changed and `check_url` has not returned pass this session. It never hard-loops (`stop_hook_active` allows the stop).

## Install

From a local clone of this repo:

```bash
claude plugin install ./plugins/claude-code
```

Or add the MCP server only:

```bash
claude mcp add --transport http urldone https://urldone.dev/mcp
```

Then paste [`snippets/CLAUDE.md`](../../snippets/CLAUDE.md) into `CLAUDE.md`.

First MCP call may run `create_account` (no API key yet). Persist `api_key` as `URLDONE_API_KEY` or an MCP header.

Docs: https://urldone.dev/install
