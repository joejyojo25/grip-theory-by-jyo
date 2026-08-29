import { describe, expect, it } from "vitest";
import { filterPosts } from "./filterPosts";
import { posts } from "../content/en";
import type { FilterKey } from "../types";

describe("filterPosts", () => {
  it("returns all posts for the 'all' filter", () => {
    const result = filterPosts(posts, "all");
    expect(result).toHaveLength(posts.length);
  });

  it("returns only posts matching a specific category", () => {
    const result = filterPosts(posts, "gear");
    expect(result.every((p) => p.category === "gear")).toBe(true);
  });

  it("returns posts covering all defined categories", () => {
    const categories = new Set(posts.map((p) => p.category));
    expect(categories).toEqual(new Set(["places", "practice", "gear"]));
  });

  it("treats the 'all' key explicitly", () => {
    const all = filterPosts(posts, "all" as FilterKey);
    expect(all).toEqual(posts);
  });
});
