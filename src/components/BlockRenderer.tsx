import type { ReactNode } from "react";
import type { PostBlock } from "../types";
import { useLanguage } from "../context/useLanguage";
import { content } from "../content";
import Newsletter from "./Newsletter";

function inlineHtml(html: string): ReactNode {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function videoIdFromUrl(url: string): string | null {
  const yt = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/.exec(
    url,
  );
  if (yt) return yt[1];
  return null;
}

export default function BlockRenderer({
  blocks,
  offsetCtaAfter = 3,
}: {
  blocks: PostBlock[];
  offsetCtaAfter?: number;
}) {
  const { language } = useLanguage();
  const copy = content[language].article;

  const headings = blocks.filter(
    (b): b is Extract<PostBlock, { kind: "heading" }> => b.kind === "heading",
  );

  const children: ReactNode[] = [];
  let ctaInserted = false;

  blocks.forEach((block, index) => {
    const key = `${index}-${block.kind}`;

    if (!ctaInserted && headings.length >= 2 && index === offsetCtaAfter) {
      children.push(
        <div key="mid-newsletter" className="article-cta-block">
          <Newsletter />
        </div>,
      );
      ctaInserted = true;
    }

    switch (block.kind) {
      case "toc":
        if (headings.length >= 2) {
          children.push(
            <nav key={key} className="article-toc" aria-label={copy.toc}>
              <p className="toc-title">{copy.toc}</p>
              <ol>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>,
          );
        }
        break;
      case "heading":
        children.push(
          <h3 key={key} id={block.id}>
            {block.text}
          </h3>,
        );
        break;
      case "paragraph":
        children.push(
          <p
            key={key}
            dangerouslySetInnerHTML={{ __html: block.text }}
          />,
        );
        break;
      case "image":
        children.push(
          <figure key={key} className={`article-figure ratio-${block.ratio ?? "wide"}`}>
            <img src={block.src} alt={block.alt} loading="lazy" />
            {block.caption && <figcaption>{block.caption}</figcaption>}
          </figure>,
        );
        break;
      case "video": {
        const id = videoIdFromUrl(block.url);
        children.push(
          <figure key={key} className="article-video">
            <div className="video-frame">
              {id ? (
                <iframe
                  src={`https://www.youtube.com/embed/${id}`}
                  title={block.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <a href={block.url} target="_blank" rel="noopener noreferrer">
                  {block.title}
                </a>
              )}
            </div>
            {block.title && <figcaption>{block.title}</figcaption>}
          </figure>,
        );
        break;
      }
      case "quote":
        children.push(
          <blockquote key={key} className="article-pullquote">
            <span aria-hidden="true" className="pullquote-mark">
              "
            </span>
            <p>{inlineHtml(block.text)}</p>
            {block.author && <cite>{block.author}</cite>}
          </blockquote>,
        );
        break;
      case "info":
        children.push(
          <aside key={key} className="article-callout">
            {block.title && <p className="callout-title">{block.title}</p>}
            <div dangerouslySetInnerHTML={{ __html: block.text }} />
          </aside>,
        );
        break;
      case "list":
        children.push(
          <div key={key} className="article-list-block">
            {block.title && <p className="list-title">{block.title}</p>}
            <ul>
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>,
        );
        break;
      case "faq":
        children.push(
          <details key={key} className="article-faq" open={false}>
            <summary>{copy.faq}</summary>
            {block.items.map((item, i) => (
              <div key={i} className="faq-item">
                <p className="faq-q">{item.q}</p>
                <p
                  className="faq-a"
                  dangerouslySetInnerHTML={{ __html: item.a }}
                />
              </div>
            ))}
          </details>,
        );
        break;
    }
  });

  return <>{children}</>;
}
