## UrlDone — verify before you say done

Call UrlDone on the live URL before claiming completion.

- Mint a key with `create_account` if needed (20 free checks).
- `check_url` returns compact JSON: `verdict`, `reasons`, `console_errors`, `failed_requests`, `broken_links`, `expectations`.
- Fail ⇒ fix ⇒ re-check. Out of credits ⇒ hand `top_up_url` to the owner.
- Spec: https://urldone.dev/llms.txt
- MCP: https://urldone.dev/mcp
- CLI: `npx urldone <url>`
