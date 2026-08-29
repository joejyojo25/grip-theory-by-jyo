import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { FilterKey } from "../types";
import { useLanguage } from "../context/useLanguage";
import { content } from "../content";
import { postsByLanguage } from "../content";
import { filterPosts } from "../lib/filterPosts";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { SITE_BASE, homeUrl } from "../lib/urls";
import StoryCard from "../components/StoryCard";
import Newsletter from "../components/Newsletter";

const VALID_FILTERS: FilterKey[] = ["all", "places", "practice", "gear"];

export default function Home() {
  const { language } = useLanguage();
  const copy = content[language];
  const posts = postsByLanguage[language];
  const [searchParams, setSearchParams] = useSearchParams();

  useDocumentTitle({
    title: "Grip Theory by Jyo - Climbing France",
    description: copy.journalIntro,
    url: homeUrl(language),
    lang: language,
    alternateUrls: { en: homeUrl("en"), fr: homeUrl("fr") },
    image: `${SITE_BASE}/og.png`,
  });

  const rawFilter = searchParams.get("category") ?? "all";
  const filter: FilterKey = VALID_FILTERS.includes(rawFilter as FilterKey)
    ? (rawFilter as FilterKey)
    : "all";

  const filteredCards = useMemo(() => filterPosts(posts, filter), [filter, posts]);

  const setFilter = (key: FilterKey) => {
    const next = new URLSearchParams(searchParams);
    if (key === "all") {
      next.delete("category");
    } else {
      next.set("category", key);
    }
    setSearchParams(next, { replace: false });
  };

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="hero-intro">{copy.intro}</p>
          <a className="primary-cta" href={`/${language}/#journal`}>
            {copy.cta}
            <span aria-hidden="true">↘</span>
          </a>
        </div>
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1800&q=88"
            alt={copy.imageAlt}
          />
          <div className="route-line" aria-hidden="true" />
          <p className="image-note">{copy.imageNote}</p>
        </div>
      </section>

      <section className="journal section" id="journal">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{copy.journalKicker}</p>
            <h2>{copy.journalTitle}</h2>
          </div>
          <p>{copy.journalIntro}</p>
        </div>
        <div className="filter-row" aria-label="Filter journal stories">
          {(Object.keys(copy.filters) as FilterKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className={filter === key ? "active" : ""}
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
            >
              {copy.filters[key]}
            </button>
          ))}
        </div>
        <div className="story-grid" aria-live="polite">
          {filteredCards.map((card, index) => (
            <StoryCard key={card.slug} post={card} index={index} category={filter} />
          ))}
          {filteredCards.length === 0 && <p className="empty-state">{copy.empty}</p>}
        </div>
      </section>

      <section className="themes section" id="themes">
        <div className="themes-intro">
          <p className="eyebrow">{copy.themesKicker}</p>
          <h2>{copy.themesTitle}</h2>
          <p>{copy.themesIntro}</p>
        </div>
        <div className="theme-list">
          {copy.themes.map(([number, title, description]) => (
            <div className="theme-row" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </section>

      <aside className="manifesto">
        <div className="hold hold-one" aria-hidden="true" />
        <blockquote>“{copy.quote}”</blockquote>
        <div className="hold hold-two" aria-hidden="true" />
      </aside>

      <section className="about section" id="about">
        <div className="about-stamp" aria-hidden="true">
          <span>GRIP</span>
          <span>THEORY</span>
          <small>FR · 2026</small>
        </div>
        <div className="about-copy">
          <p className="eyebrow">{copy.aboutKicker}</p>
          <h2>{copy.aboutTitle}</h2>
          <p>{copy.aboutBody}</p>
          <p className="about-note">{copy.aboutNote}</p>
        </div>
      </section>

      <Newsletter />

      <div className="safety-note">
        <span aria-hidden="true">!</span>
        <p>{copy.safety}</p>
      </div>
    </>
  );
}
