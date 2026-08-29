import { describe, expect, it } from "vitest";
import { posts as enPosts } from "../content/en";
import { posts as frPosts } from "../content/fr";

describe("bilingual content parity", () => {
  it("has the same number of posts in both languages", () => {
    expect(frPosts).toHaveLength(enPosts.length);
  });

  it("keeps post slugs aligned between languages", () => {
    expect(frPosts.map((p) => p.slug).sort()).toEqual(enPosts.map((p) => p.slug).sort());
  });

  it("gives every English post unique slugs", () => {
    const slugs = enPosts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("builds articles with at least one section and paragraph", () => {
    for (const post of enPosts) {
      expect(post.sections.length).toBeGreaterThan(0);
      expect(post.sections[0].paragraphs.length).toBeGreaterThan(0);
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.category).toMatch(/^(places|practice|gear)$/);
    }
  });

  it("uses only valid categories from filter list", () => {
    const valid = ["places", "practice", "gear"];
    for (const post of [...enPosts, ...frPosts]) {
      expect(valid).toContain(post.category);
    }
  });
});
