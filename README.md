# UrlDone

The check your coding agent runs before it says done.

Hosted URL check for coding agents. Call it over MCP or REST on a preview, staging, or production URL, read compact JSON, fix the page, then say done.

**The user of this product is the agent.** Humans only pay.

Production: [https://urldone.dev](https://urldone.dev)

## MCP

Streamable HTTP:

```
https://urldone.dev/mcp
```

Directory listings should append attribution, e.g. `https://urldone.dev/mcp?source=glama`. Allowed `source` values: `registry`, `glama`, `mcp.so`, `mcpservers.org`, `pulsemcp`, `smithery`, `npm`, `cli`, `llms.txt`, `referral`, `internal`, `other`. Unknown values become `other`.

REST (same three tools): `https://urldone.dev/api/v1`

Agent spec: [https://urldone.dev/llms.txt](https://urldone.dev/llms.txt)

CLI: `npx urldone <url>` (npm package `urldone`, sends `source=cli`)

## Quickstart — Claude Code

```bash
claude mcp add --transport http urldone https://urldone.dev/mcp
```

Or add to `.mcp.json`:

```json
{
  "mcpServers": {
    "urldone": {
      "url": "https://urldone.dev/mcp"
    }
  }
}
```

Then call `create_account` once (store `api_key`), put `Authorization: Bearer ud_…` on later calls, and run `check_url` before you say done.

Copy [`snippets/CLAUDE.md`](./snippets/CLAUDE.md) into the project. Skill: [`skills/urldone/SKILL.md`](./skills/urldone/SKILL.md).

## Quickstart — Cursor

Add to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "urldone": {
      "url": "https://urldone.dev/mcp"
    }
  }
}
```

Optional always-on rule: [`snippets/cursor-rules.mdc`](./snippets/cursor-rules.mdc) → `.cursor/rules/urldone.mdc`.

First tool call may omit the header and run `create_account`. Persist `api_key`.

## Quickstart — Codex

Add to `~/.codex/config.toml` (or the project config):

```toml
[mcp_servers.urldone]
url = "https://urldone.dev/mcp"
```

Or REST:

```bash
npx urldone --create-account
npx urldone https://your-preview.vercel.app --expect "signed in"
```

Agent rule: [`snippets/AGENTS.md`](./snippets/AGENTS.md).

## Tools

1. `create_account` — mints `ud_…` with 20 free checks. Optional `owner_email`, `source`. IP rate-limited.
2. `check_url` — headless Chromium. Compact `{ verdict, reasons, http_status, load_ms, console_errors, failed_requests, broken_links, expectations, screenshot_url, credits_remaining }`. Pass `bypass_token` for Vercel Deployment Protection.
3. `get_balance` — credits + Stripe Checkout `top_up_url`.

Auth: `Authorization: Bearer <api_key>`.

Billing: **US$0.05 / check**. Pack: **US$10 = 200 checks**. Our crashes and timeouts are not charged. Out of credits → HTTP 402 with `top_up_url` for the human owner.

MCP prompt: `verify_before_done`. Registry metadata: [`server.json`](./server.json) (`dev.urldone/urldone`).

## License

MIT
