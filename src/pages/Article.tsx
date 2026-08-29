import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { content, postsByLanguage } from "../content";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import BlockRenderer from "../components/BlockRenderer";

function siteUrl(slug: string): string {
  return `https://joejyojo25.github.io/grip-theory-by-jyo/#/post/${slug}`;
}

export default function Article() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const copy = content[language];
  const posts = postsByLanguage[language];
  const post = posts.find((p) => p.slug === slug);

  useDocumentTitle(
    post ? `${post.title} - Grip Theory by Jyo` : "Grip Theory by Jyo",
    post?.excerpt,
    post?.image,
    post ? siteUrl(post.slug) : undefined,
  );

  if (!post) {
    return (
      <section className="article-page">
        <div className="article-not-found">
          <p className="eyebrow">404</p>
          <h2>{language === "en" ? "Story not found." : "Histoire introuvable."}</h2>
          <Link className="primary-cta" to="/#journal">
            {copy.article.back}
            <span aria-hidden="true">↘</span>
          </Link>
        </div>
      </section>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    image: post.hero ?? post.image,
    datePublished: post.date,
    description: post.excerpt,
    inLanguage: language.toUpperCase(),
    author: { "@type": "Person", name: post.author ?? "Jyo" },
    publisher: {
      "@type": "Organization",
      name: "Grip Theory by Jyo",
      logo: { "@type": "ImageObject", url: `${siteUrl("")}og.png` },
    },
    mainEntityOfPage: siteUrl(post.slug),
  };

  const faqLd =
    post.faq && post.faq.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  const related =
    post.related && post.related.length
      ? post.related
          .map((r) => posts.find((p) => p.slug === r.slug))
          .filter((p): p is NonNullable<typeof p> => Boolean(p))
      : [];

  const shareUrl = siteUrl(post.slug);
  const shareText = encodeURIComponent(post.title);

  return (
    <section className="article-page">
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="article">
        <header className="article-header">
          <p className="eyebrow">{post.tag}</p>
          <h1>{post.title}</h1>
          <p className="article-meta">
            <span>{post.author ?? copy.article.agencyText}</span>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <time dateTime={post.date}>{post.date}</time>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <span>
              {post.time} {copy.readTime}
            </span>
          </p>
        </header>

        <div className="article-hero">
          <img src={post.hero ?? post.image} alt={post.alt} />
          {post.excerpt && <p className="article-deck">{post.excerpt}</p>}
        </div>

        <div className="article-body">
          <BlockRenderer blocks={post.blocks} />

          {related.length > 0 && (
            <div className="article-related">
              <p className="eyebrow">{copy.article.related}</p>
              <div className="related-grid">
                {related.map((r) => (
                  <Link key={r.slug} className="related-card" to={`/post/${r.slug}`}>
                    <span className="read-more">{copy.article.readMore} ↘</span>
                    <h3>{r.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {post.authorNote && (
            <div className="article-author">
              <p className="eyebrow">{copy.article.authorKicker}</p>
              <p className="author-name">{post.author ?? "Jyo"}</p>
              <p className="author-note">{post.authorNote}</p>
            </div>
          )}

          <div className="article-share">
            <span>{copy.article.share}</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            <a
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <Link className="primary-cta" to="/#journal">
            {copy.article.back}
            <span aria-hidden="true">↘</span>
          </Link>
        </div>
      </article>
    </section>
  );
}
