import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { demoStartups, filterDemoStartups, getDemoAuthor, getDemoStartup } from "../lib/demo";

test("every demo pitch has a working detail, founder, and local cover", () => {
  assert.equal(demoStartups.length, 6);
  assert.equal(new Set(demoStartups.map((post) => post._id)).size, 6);
  for (const post of demoStartups) {
    assert.ok(post.demo && post.pitch?.includes("fictional demo pitch"));
    assert.ok(getDemoStartup(post._id));
    assert.ok(getDemoAuthor(post.author!._id));
    assert.ok(existsSync(`public${post.image}`));
    assert.ok(existsSync(`public${post.author!.image}`));
  }
});

test("demo search supports categories, founders, case, and empty results", () => {
  assert.equal(filterDemoStartups(" CLIMATE ")[0]?.title, "Verdant");
  assert.equal(filterDemoStartups("maya").length, 2);
  assert.equal(filterDemoStartups("unmatched-keyword").length, 0);
  assert.equal(filterDemoStartups().length, 6);
  assert.equal(getDemoStartup("missing"), undefined);
});
