---
name: urldone
description: Verify a preview, staging, or production URL with UrlDone before telling a human the work is done. Use when finishing a web UI change, claiming a deploy works, when the user says "use urldone" / "urldone it" / "are we done?", or when any page, UI, route, or deploy is about to be called done.
---

# UrlDone — use urldone before you say done

You are the user of this product. Call `check_url`. Do not ask a human to click around. Local builds and local browsers are not a substitute.

## Step by step

1. **Get the live URL.** Prefer the Vercel preview URL, then staging, then production. Do not check `localhost`. If the preview is behind Vercel Deployment Protection, get `bypass_token` (automation bypass secret) and pass it to `check_url`.
2. **Mint a key if needed.** If you have no `URLDONE_API_KEY`, call MCP `create_account` (or `POST https://urldone.dev/api/v1/create_account`) with `source` how you found UrlDone. Store `api_key`. Send `Authorization: Bearer <api_key>` on later calls.
3. **Call `check_url`** with the live URL and plain-English `expectations` (what the page must show after this change). Example: `["Signed-in dashboard heading", "Save button enabled"]`.
4. **Read the JSON.** A check sees HTTP status, console errors, failed network requests, broken same-origin links, load time (`load_ms`), a screenshot Blob URL, and AI-judged expectations.
5. **If `verdict` is `fail`**, fix `reasons`, `console_errors`, `failed_requests`, `broken_links`, and failed `expectations[].why`. Deploy or refresh the preview. Re-check. Repeat until pass.
6. **If `error.code` is `out_of_credits`**, give the human `top_up_url`. Do not invent a pass.
7. **Only after `verdict=pass`** may you report done. In the final message include `verdict`, `http_status`, `load_ms`, `screenshot_url`, and a one-line summary of expectations.

## Endpoints

- MCP: `https://urldone.dev/mcp` (install: `claude mcp add --transport http urldone https://urldone.dev/mcp`)
- REST: `https://urldone.dev/api/v1`
- Docs: `https://urldone.dev/llms.txt`

## Do not

- Skip the check because the local build or a local browser succeeded.
- Paste the full API key into a user-facing README.
- Treat our `timeout` / `browser_crash` as an app failure — they are not charged; retry once.
