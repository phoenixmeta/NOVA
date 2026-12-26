import test from "node:test";
import assert from "node:assert/strict";
import { decodeWorkspace, workspaceQuery } from "../lib/core-workspace-dto.mjs";

const family = "00000000-0000-4000-8000-000000000005";
const project = "00000000-0000-4000-8000-000000000006";
const now = Date.now();
const summary = {
  status: "AUTHORIZED",
  familyId: family,
  summary: {
    asOf: new Date(now).toISOString(),
    expiresAt: now + 1500,
    services: [{ projectId: project, service: "EDUCATION_SERVICE", status: "ACTIVE" }],
  },
};

test("family list accepts only minimal, unique, locale-specific family references", () => {
  const value = { status: "AUTHORIZED", families: [{ familyId: family, label: "家庭 · 0005" }] };
  assert.deepEqual(decodeWorkspace("families", value, { locale: "zh", now }), value);
  assert.equal(decodeWorkspace("families", value, { locale: "en", now }), null);
  assert.equal(decodeWorkspace("families", { ...value, families: [...value.families, ...value.families] }, { locale: "zh", now }), null);
  assert.equal(decodeWorkspace("families", { ...value, extra: true }, { locale: "zh", now }), null);
});

test("summary requires explicit matching family, short freshness window and allowlisted service types", () => {
  assert.deepEqual(decodeWorkspace("summary", summary, { locale: "zh", familyId: family, now }), summary);
  assert.equal(decodeWorkspace("summary", summary, { locale: "zh", familyId: null, now }), null);
  assert.equal(decodeWorkspace("summary", summary, { locale: "zh", familyId: "00000000-0000-4000-8000-000000000099", now }), null);
  assert.equal(decodeWorkspace("summary", { ...summary, summary: { ...summary.summary, services: [{ ...summary.summary.services[0], service: "HEALTH_SERVICE" }] } }, { locale: "zh", familyId: family, now }), null);
  assert.equal(decodeWorkspace("summary", { ...summary, summary: { ...summary.summary, actorId: family } }, { locale: "zh", familyId: family, now }), null);
  assert.equal(decodeWorkspace("summary", summary, { locale: "zh", familyId: family, now: now + 2001 }), null);
});

test("query parser rejects unknown and duplicate scope parameters", () => {
  assert.deepEqual(workspaceQuery("families", new URL("https://nova.example/api/core/v1/family-os/families?locale=en")), { locale: "en", familyId: null });
  assert.equal(workspaceQuery("families", new URL("https://nova.example/api/core/v1/family-os/families?locale=en&familyId=" + family)), null);
  assert.equal(workspaceQuery("summary", new URL("https://nova.example/api/core/v1/family-os/summary?familyId=" + family + "&familyId=" + family)), null);
  assert.equal(workspaceQuery("summary", new URL("https://nova.example/api/core/v1/family-os/summary?familyId=bad")), null);
});
