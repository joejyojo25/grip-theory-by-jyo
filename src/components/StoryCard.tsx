import { Link } from "react-router-dom";
import type { FilterKey, Post } from "../types";
import { useLanguage } from "../context/useLanguage";
import { content } from "../content";

export default function StoryCard({
  post,
  index,
  category,
}: {
  post: Post;
  index: number;
  category: FilterKey;
}) {
  const { language } = useLanguage();
  const copy = content[language];

  const to =
    `/${language}/post/${post.slug}` +
    (category === "all" ? "" : `?category=${category}`);

  return (
    <article className="story-card">
      <Link className="story-card-link" to={to} aria-label={post.title}>
        <div className="story-image-wrap">
          <img src={post.image} alt={post.alt} loading="lazy" />
          <span className="story-number">0{index + 1}</span>
        </div>
        <div className="story-meta">
          <span>{post.tag}</span>
          <span>
            {post.time} {copy.readTime}
          </span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="read-more">{copy.article.readMore} ↗</span>
      </Link>
    </article>
  );
}
