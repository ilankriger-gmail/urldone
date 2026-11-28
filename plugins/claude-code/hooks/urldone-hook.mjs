#!/usr/bin/env node
/**
 * UrlDone stop/after-tool hook. Safe: reminds at most once per stop cycle.
 * Never hard-loops. Usage: node urldone-hook.mjs <stop|after-tool|after-edit>
 *
 * Env for tests: URLDONE_HOOK_UI_CHANGED=0|1  URLDONE_HOOK_PASSED=0|1
 * Marker files live under os.tmpdir() keyed by cwd (no repo pollution).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const UI_RE =
  /\.(html|css|scss|sass|less|jsx|tsx|vue|svelte|astro|mdx)$/i;

function dir() {
  const key = createHash("sha256").update(process.cwd()).digest("hex").slice(0, 16);
  const path = join(tmpdir(), `urldone-hook-${key}`);
  mkdirSync(path, { recursive: true });
  return path;
}

function marker(name) {
  return join(dir(), name);
}

function readStdin() {
  try {
    if (process.stdin.isTTY) return "";
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function parseJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function alreadyPassed() {
  if (process.env.URLDONE_HOOK_PASSED === "1") return true;
  if (process.env.URLDONE_HOOK_PASSED === "0") return false;
  return existsSync(marker("pass"));
}

function markPassed() {
  writeFileSync(marker("pass"), `${new Date().toISOString()}\n`);
}

function markUiChanged() {
  writeFileSync(marker("ui"), `${new Date().toISOString()}\n`);
}

function uiChanged() {
  if (process.env.URLDONE_HOOK_UI_CHANGED === "1") return true;
  if (process.env.URLDONE_HOOK_UI_CHANGED === "0") return false;
  if (existsSync(marker("ui"))) return true;
  const git = spawnSync("git", ["diff", "--name-only", "HEAD"], {
    encoding: "utf8",
    timeout: 2000,
  });
  if (git.status !== 0) return false;
  const extra = spawnSync("git", ["ls-files", "--others", "--exclude-standard"], {
    encoding: "utf8",
    timeout: 2000,
  });
  const names = `${git.stdout || ""}\n${extra.stdout || ""}`;
  return names.split("\n").some((name) => UI_RE.test(name.trim()));
}

function looksLikePass(payload) {
  const text = typeof payload === "string" ? payload : JSON.stringify(payload);
  return /"verdict"\s*:\s*"pass"/.test(text) && /check_url|CheckVerdict|http_status/.test(text);
}

function looksLikeUiPath(payload) {
  const text = typeof payload === "string" ? payload : JSON.stringify(payload);
  return UI_RE.test(text);
}

function stopShouldRemind(input) {
  if (input.stop_hook_active === true) return false;
  if (Number(input.loop_count) >= 1) return false;
  if (alreadyPassed()) return false;
  return uiChanged();
}

const reminder =
  "Visible work changed this session and UrlDone check_url has not returned pass. Get the preview/staging/prod URL, call check_url (use urldone), fix if it fails, then stop. Do not invent a pass.";

function main() {
  const mode = process.argv[2] || "stop";
  const raw = readStdin();
  const input = parseJson(raw);

  if (mode === "after-tool") {
    if (looksLikePass(raw) || looksLikePass(input)) markPassed();
    process.exit(0);
  }

  if (mode === "after-edit") {
    if (looksLikeUiPath(raw) || looksLikeUiPath(input)) markUiChanged();
    process.exit(0);
  }

  if (!stopShouldRemind(input)) {
    process.exit(0);
  }

  // Claude Code Stop: JSON decision block (once; stop_hook_active prevents a loop).
  // Cursor stop: followup_message with loop_limit 1 on the hook config.
  const claude = input.stop_hook_active !== undefined || input.hook_event_name === "Stop";
  if (claude) {
    process.stdout.write(
      JSON.stringify({ decision: "block", reason: reminder }) + "\n",
    );
  } else {
    process.stdout.write(JSON.stringify({ followup_message: reminder }) + "\n");
  }
  process.exit(0);
}

main();
