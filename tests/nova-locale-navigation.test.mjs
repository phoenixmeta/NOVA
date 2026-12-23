import test from "node:test";
import assert from "node:assert/strict";
import { getDocumentLocale } from "../lib/locale-navigation.ts";
import { readFileSync } from "node:fs";

test("document language follows each known public route, including deep Wealth and Education pages", () => {
  const routes=JSON.parse(readFileSync(new URL("../lib/public-routes.json",import.meta.url),"utf8"));
  for (const [zh,en] of Object.entries(routes)) {
    assert.equal(getDocumentLocale(zh),"zh",zh);
    assert.equal(getDocumentLocale(en),"en",en);
  }
  assert.equal(getDocumentLocale("/xx/education"),null);
});
