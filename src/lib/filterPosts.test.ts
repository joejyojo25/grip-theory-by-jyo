import { describe, expect, it } from "vitest";
import { filterPosts } from "./filterPosts";
import { postsByLanguage } from "../content";
import type { FilterKey, Post } from "../types";

function makePost(category: Post["category"]): Post {
  return {
    slug: `post-${category}`,
    category,
    tag: "TAG",
    title: "Title",
    excerpt: "Excerpt",
    time: "5",
    image: "",
    alt: "",
    date: "2026-01-01",
    markdown: "",
    blocks: [],
  };
}

describe("filterPosts", () => {
  it("returns all posts for the 'all' filter", () => {
    const fixture = [makePost("places"), makePost("gear"), makePost("practice")];
    expect(filterPosts(fixture, "all")).toHaveLength(3);
  });

  it("returns only posts matching a specific category", () => {
    const fixture = [makePost("places"), makePost("gear")];
    expect(filterPosts(fixture, "gear")).toEqual([makePost("gear")]);
  });

  it("returns every published post for 'all'", () => {
    const result = filterPosts(postsByLanguage.en, "all");
    expect(result).toHaveLength(postsByLanguage.en.length);
  });

  it("has no posts for a category with none defined (empty result)", () => {
    const fixture = [makePost("places")];
    expect(filterPosts(fixture, "gear" as FilterKey)).toEqual([]);
  });
});
