import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isFamilyCenterPath } from "../lib/family-center-route.mjs";

test("only exact localized Family Center navigation paths are accepted", () => {
  for (const p of ["/zh/family-center","/en/family-center","/zh/family-center/entry","/en/family-center/entry","/zh/family-center/"]) assert.equal(isFamilyCenterPath(p), true, p);
  for (const p of ["/family-center","/xx/family-center","/zh/family-center/private","/zh/family-center/entry/extra","/zh/family-center//","/zh/family-center?x=1","//en/family-center","/api/core/v1/family-os/families",null]) assert.equal(isFamilyCenterPath(p), false, String(p));
  assert.equal(isFamilyCenterPath(undefined), false);
});

test("family workspace routes never enter public content registry", () => {
  const routes = JSON.parse(readFileSync(new URL("../lib/public-routes.json", import.meta.url), "utf8"));
  for (const p of [...Object.keys(routes), ...Object.values(routes)]) assert.equal(isFamilyCenterPath(p), false, p);
});
