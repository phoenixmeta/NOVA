import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isFamilyCenterPath } from "../lib/family-center-route.mjs";

test("only exact localized Family Center navigation paths are accepted", () => {
  for (const path of ["/zh/family-center", "/en/family-center", "/zh/family-center/entry", "/en/family-center/entry", "/zh/family-center/"]) {
    assert.equal(isFamilyCenterPath(path), true, path);
  }
  for (const path of ["/family-center", "/xx/family-center", "/zh/family-center/private", "/zh/family-center/entry/extra", "/zh/family-center//", "/zh/family-center?x=1", "//en/family-center", "/api/core/v1/family-os/families"]) {
    assert.equal(isFamilyCenterPath(path), false, path);
  }
  assert.equal(isFamilyCenterPath(undefined), false);
});

test("Family Center routes stay outside the public content and sitemap registry", () => {
  const routes = JSON.parse(readFileSync(new URL("../lib/public-routes.json", import.meta.url), "utf8"));
  for (const path of [...Object.keys(routes), ...Object.values(routes)]) assert.equal(isFamilyCenterPath(path), false, path);
});
