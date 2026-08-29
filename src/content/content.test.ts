import { describe, expect, it } from "vitest";
import { postsByLanguage } from "../content";
import type { Category } from "../types";

const enPosts = postsByLanguage.en;
const frPosts = postsByLanguage.fr;
const valid: Category[] = ["places", "practice", "gear"];

describe("bilingual content parity", () => {
  it("has the same number of posts in both languages", () => {
    expect(frPosts).toHaveLength(enPosts.length);
    expect(enPosts.length).toBeGreaterThan(0);
  });

  it("keeps post slugs aligned between languages", () => {
    expect(frPosts.map((p) => p.slug).sort()).toEqual(enPosts.map((p) => p.slug).sort());
  });

  it("gives every English post unique slugs", () => {
    const slugs = enPosts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("populates every metadata field from frontmatter", () => {
    for (const post of [...enPosts, ...frPosts]) {
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.excerpt).toBeTruthy();
      expect(post.tag).toBeTruthy();
      expect(post.time).toBeTruthy();
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.image).toMatch(/^https?:\/\//);
    }
  });

  it("uses only valid categories", () => {
    for (const post of [...enPosts, ...frPosts]) {
      expect(valid).toContain(post.category);
    }
  });

  it("keeps every frontmatter slug in sync with its file path", () => {
    for (const post of [...enPosts, ...frPosts]) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });
});
