# UrlDone

The check your coding agent runs before it says done.

**Trigger phrase:** say **use urldone** — the agent must call `check_url` on the preview/staging/prod URL and only report done after `verdict=pass`.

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
Install: [https://urldone.dev/install](https://urldone.dev/install)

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

## Plugins (Claude Code and Cursor)

Both plugins connect the MCP server, load the UrlDone skill, and add an end-of-task hook that reminds the agent once if it changed visible work and has not run `check_url` with a passing verdict. They never hard-loop. Trigger phrase: **use urldone**.

**Claude Code** ([`plugins/claude-code`](./plugins/claude-code)):

```bash
git clone https://github.com/ilankriger-gmail/urldone
claude plugin install ./urldone/plugins/claude-code
```

**Cursor** ([`plugins/cursor`](./plugins/cursor)): load `plugins/cursor` as a local plugin, or copy `mcp.json` to `.cursor/mcp.json` and `rules/urldone.mdc` to `.cursor/rules/urldone.mdc`. Details in [`plugins/cursor/README.md`](./plugins/cursor/README.md).

## Tools

1. `create_account` — mints `ud_…` with 20 free checks. Optional `owner_email`, `source`. IP rate-limited.
2. `check_url` — headless Chromium. Compact `{ verdict, reasons, http_status, load_ms, console_errors, failed_requests, broken_links, expectations, screenshot_url, credits_remaining }`. Pass `bypass_token` for Vercel Deployment Protection.
3. `get_balance` — credits + Stripe Checkout `top_up_url`.

Auth: `Authorization: Bearer <api_key>`.

Billing: **US$0.05 / check**. Pack: **US$10 = 200 checks**. Our crashes and timeouts are not charged. Out of credits → HTTP 402 with `top_up_url` for the human owner.

MCP prompt: `verify_before_done`. Registry metadata: [`server.json`](./server.json) (`dev.urldone/urldone`).

A check sees HTTP status, console errors, failed network requests, broken same-origin links, load time, a screenshot (Blob URL), and plain-English expectations judged by AI.

**UrlDone vs local browsers.** Playwright MCP, Chrome DevTools MCP, and Vercel agent-browser are free and local, and great when a browser is already at hand. UrlDone is the outside-in check after deploy: from the public internet against the real preview/staging/prod URL, for agents in the cloud or CI with no browser, tiny JSON instead of a full browser in context, protected Vercel previews with `bypass_token`, zero signup.

## License

MIT
