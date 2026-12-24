import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

test("mod manifest targets the Alpha 0.4 authoring format", () => {
  const manifest = read("mod.toml");
  assert.match(manifest, /id = "simoder\.skip_intro"/);
  assert.match(manifest, /version = "1\.1\.0"/);
  assert.match(manifest, /format = "simoder\.authoring"/);
  assert.match(manifest, /entry = "scripts\/main\.luau"/);
});

test("SkipIntro automates the Base intro.skip UI action without legacy-only behavior", () => {
  const script = read("scripts/main.luau");
  assert.match(script, /api\.uiActions\.set\(ACTION_ID, true\)/);
  assert.match(script, /ACTION_ID = "intro\.skip"/);
  const uiActionsAt = script.indexOf("api.uiActions");
  const legacyAt = script.indexOf("api.game");
  assert.ok(uiActionsAt >= 0, "must use the Alpha 0.4 api.uiActions facade");
  assert.ok(legacyAt === -1 || legacyAt > uiActionsAt, "legacy api.game is fallback only");
});

test("README documents that the MCP skip tool stays available without the mod", () => {
  const readme = read("README.md");
  assert.match(readme, /simcity_skip_intro/);
  assert.match(readme, /without.*this mod|without the mod|without this mod/i);
  assert.match(readme, /api\.uiActions/);
  assert.doesNotMatch(readme, /api\.game\.setSkipIntro\(true\)` support/);
});
