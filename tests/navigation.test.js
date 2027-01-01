import { test } from "node:test";
import assert from "node:assert/strict";
import { getTargetIdFromHref } from "../frontend/src/utils/navigation.js";

test("extracts target id from hash href", () => {
  assert.equal(getTargetIdFromHref("#projects"), "projects");
  assert.equal(getTargetIdFromHref("#about-me"), "about-me");
});

test("returns empty string for non-hash href", () => {
  assert.equal(getTargetIdFromHref("https://example.com"), "");
  assert.equal(getTargetIdFromHref(""), "");
});

test("returns empty string for non-string input", () => {
  assert.equal(getTargetIdFromHref(null), "");
  assert.equal(getTargetIdFromHref(undefined), "");
  assert.equal(getTargetIdFromHref(42), "");
});
