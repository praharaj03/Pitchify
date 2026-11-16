import { test } from "node:test";
import assert from "node:assert/strict";
import { formSchema } from "../lib/validation";

const valid = { title: "  A useful idea  ", description: "A detailed description of a useful new startup.", category: "Education", link: "https://example.com/cover.png", pitch: "A real pitch with enough detail to get started." };

test("pitch validation trims submitted text and accepts valid data", () => {
  assert.equal(formSchema.parse(valid).title, "A useful idea");
});

test("pitch validation rejects missing, oversized, and non-HTTPS inputs", () => {
  for (const overrides of [{ title: " " }, { category: "x" }, { description: "short" }, { pitch: "x".repeat(20001) }, { link: "not-a-url" }, { link: "" }, { link: "javascript:alert(1)" }, { link: "http://127.0.0.1/image" }, { title: null }]) assert.equal(formSchema.safeParse({ ...valid, ...overrides }).success, false);
});
