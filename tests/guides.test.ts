import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { guideWords, guides } from "../content/guides";
import { sizePages } from "../content/sizes";
import { publicPaths } from "../lib/site";

const knownPaths = new Set<string>([
  ...publicPaths,
  ...sizePages.map((page) => page.path),
  ...guides.map((guide) => guide.path),
]);

describe("guides", () => {
  it("gives every guide its own slug, title, and description", () => {
    for (const key of ["slug", "path", "title", "description", "h1"] as const) {
      const values = guides.map((guide) => guide[key]);
      assert.equal(new Set(values).size, values.length, `duplicate ${key}`);
    }
  });

  it("writes at least 400 words and cites at least one outside source", () => {
    for (const guide of guides) {
      const words = guideWords(guide);
      assert.ok(words >= 400, `${guide.path} has ${words} words`);
      assert.ok(
        guide.sources.some((source) => source.url.startsWith("https://")),
        `${guide.path} cites no outside source`,
      );
    }
  });

  it("links only to pages that exist", () => {
    for (const guide of guides) {
      for (const link of guide.related) {
        assert.ok(knownPaths.has(link.href), `${guide.path} links to missing ${link.href}`);
      }
    }
  });

  it("keeps dates in order", () => {
    for (const guide of guides) {
      assert.match(guide.published, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(guide.updated >= guide.published, guide.path);
    }
  });
});
