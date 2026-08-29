export type Language = "en" | "fr";
export type Category = "places" | "practice" | "gear";
export type FilterKey = "all" | Category;

export interface Post {
  slug: string;
  category: Category;
  tag: string;
  title: string;
  body: string;
  time: string;
  image: string;
  alt: string;
  date: string;
  sections: PostSection[];
}

export interface PostSection {
  heading: string;
  paragraphs: string[];
}
