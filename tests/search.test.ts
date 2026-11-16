import { test } from "node:test";
import assert from "node:assert/strict";
import { parse, evaluate } from "groq-js";
import { STARTUPS_QUERY } from "../sanity/lib/queries";

test("search never returns matching authors, playlists, or startups without slugs", async () => {
  const dataset = [
    { _id: "startup-1", _type: "startup", _createdAt: "2026-01-01", title: "Climate idea", category: "Climate", slug: { current: "climate-idea" } },
    { _id: "author-1", _type: "author", title: "Climate founder" },
    { _id: "playlist-1", _type: "playlist", title: "Climate picks" },
    { _id: "startup-2", _type: "startup", title: "Climate without slug" },
  ];
  for (const search of ["*climate*", null]) {
    const result = await (await evaluate(parse(STARTUPS_QUERY), { dataset, params: { search } })).get();
    assert.deepEqual(result.map((post: { _id: string }) => post._id), ["startup-1"]);
  }
});
