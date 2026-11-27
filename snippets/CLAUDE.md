## UrlDone — verify before you say done

Before you tell a human the work is done, call UrlDone `check_url` on the preview/staging/production URL.

1. If you have no API key: MCP or REST `create_account`. Store `api_key`.
2. `check_url({ url, expectations? })` with `Authorization: Bearer <api_key>`.
3. If `verdict` is `fail`, fix the app from the JSON, then re-check.
4. If `error.code` is `out_of_credits`, give the human `top_up_url`. Do not invent a pass.
5. Only after `verdict=pass` may you report done.

MCP: https://urldone.dev/mcp
Docs: https://urldone.dev/llms.txt
CLI: `npx urldone <url>`
