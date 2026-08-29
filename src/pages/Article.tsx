import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { content, postsByLanguage } from "../content";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Article() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const copy = content[language];
  const posts = postsByLanguage[language];
  const post = posts.find((p) => p.slug === slug);

  useDocumentTitle(post ? `${post.title} — Grip Theory by Jyo` : "Grip Theory by Jyo");

  const jsonLd = post
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        image: post.image,
        datePublished: post.date,
        description: post.body,
        inLanguage: language.toUpperCase(),
        author: { "@type": "Person", name: "Jyo" },
      }
    : null;

  return (
    <section className="article-page">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {post ? (
        <article className="article">
          <div className="section-heading article-heading">
            <div>
              <p className="eyebrow">{post.tag}</p>
              <h2>{post.title}</h2>
            </div>
            <p>
              {copy.article.agencyText} · {post.time} {copy.readTime}
            </p>
          </div>
          <div className="article-hero">
            <img src={post.image} alt={post.alt} />
          </div>
          <div className="article-body">
            {post.sections.map((section) => (
              <div className="article-section" key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ))}
            <Link className="primary-cta" to="/#journal">
              {copy.article.back}
              <span aria-hidden="true">↘</span>
            </Link>
          </div>
        </article>
      ) : (
        <div className="article-not-found">
          <p className="eyebrow">404</p>
          <h2>{language === "en" ? "Story not found." : "Histoire introuvable."}</h2>
          <Link className="primary-cta" to="/#journal">
            {copy.article.back}
            <span aria-hidden="true">↘</span>
          </Link>
        </div>
      )}
    </section>
  );
}
