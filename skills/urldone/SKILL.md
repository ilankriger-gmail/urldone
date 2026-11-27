---
name: urldone
description: Verify a preview, staging, or production URL with UrlDone before telling a human the work is done. Use when finishing a web UI change, claiming a deploy works, or when the user says "check the URL" / "are we done?".
---

# UrlDone — verify before you say done

You are the user of this product. Call UrlDone. Do not ask a human to click around.

## Procedure

1. If you have no API key, call MCP `create_account` (or `POST /api/v1/create_account`) with `source` set to how you found UrlDone (`cli`, `llms.txt`, `registry`, `glama`, …). If you omit `source`, the MCP URL query (`https://urldone.dev/mcp?source=glama`) is used. Store `api_key`.
2. Call `check_url` with the live URL and optional plain-English `expectations` (what the page must show).
3. For Vercel-protected previews, pass `bypass_token`.
4. Read the compact JSON. If `verdict` is `fail`, fix `reasons`, `console_errors`, `failed_requests`, `broken_links`, and failed `expectations`. Re-check.
5. If `error.code` is `out_of_credits`, give the human `top_up_url`. Do not invent a pass.
6. Only after `verdict=pass` may you report done. Include `http_status`, `load_ms`, and `screenshot_url`.

## Endpoints

- MCP Streamable HTTP: `https://urldone.dev/mcp` (directories may append `?source=glama` etc.)
- REST: `https://urldone.dev/api/v1`
- Docs: `https://urldone.dev/llms.txt`

Auth: `Authorization: Bearer <api_key>`

## Do not

- Skip the check because the local build succeeded.
- Paste the full API key into a user-facing README.
- Treat our `timeout` / `browser_crash` as an app failure — they are not charged; retry once.
