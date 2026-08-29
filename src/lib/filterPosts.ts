import type { Category, FilterKey, Post } from "../types";

export function filterPosts(posts: Post[], filter: FilterKey): Post[] {
  if (filter === "all") return posts;
  return posts.filter((post) => post.category === (filter as Category));
}
