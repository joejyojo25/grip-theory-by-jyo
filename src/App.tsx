import { useState } from "react";

type Language = "en" | "fr";
type Category = "all" | "places" | "practice" | "gear";

const content = {
  en: {
    nav: ["Journal", "Themes", "About"],
    eyebrow: "CLIMBING · FRANCE · FIELD NOTES",
    title: "Find your next line.",
    intro: "Stories, practical guides and gear notes for climbers who would rather be outside.",
    cta: "Explore the journal",
    switchLabel: "Lire en français",
    imageAlt: "A climber moving across a sunlit rock face",
    imageNote: "01 — MOVE WITH INTENT",
    journalKicker: "FROM THE FIELD",
    journalTitle: "Climbing France, one story at a time.",
    journalIntro: "Sample stories for now. Soon, this is where Jyo's routes, lessons, gear discoveries and climbing days will live.",
    filters: { all: "All", places: "Places", practice: "Practice", gear: "Gear" },
    readTime: "MIN READ",
    cards: [
      {
        category: "places" as Category,
        tag: "BOULDERING · FONTAINEBLEAU",
        title: "Your first weekend in Fontainebleau",
        body: "A simple field plan for choosing a circuit, packing the pads and respecting the sandstone.",
        time: "6",
        image: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?auto=format&fit=crop&w=1100&q=84",
        alt: "Climber working a boulder problem in a forest",
      },
      {
        category: "practice" as Category,
        tag: "ROUTE NOTES · VERDON",
        title: "Verdon: think bigger than the climb",
        body: "Exposure, approaches, water and the way back down—the details that shape a good day above the gorge.",
        time: "8",
        image: "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=1100&q=84",
        alt: "Climber high on a rugged mountain wall",
      },
      {
        category: "gear" as Category,
        tag: "PACKING LIST · CALANQUES",
        title: "Limestone above the Mediterranean",
        body: "What earns a place in the pack when sun, sharp rock and a long approach are all part of the route.",
        time: "5",
        image: "https://images.unsplash.com/photo-1508287459906-37445322fdf6?auto=format&fit=crop&w=1100&q=84",
        alt: "Rock climber on a steep outdoor route",
      },
    ],
    themesKicker: "THE WHOLE WALL",
    themesTitle: "Anything and everything climbing.",
    themesIntro: "The journal is built to move between disciplines, destinations and the small details that make a session memorable.",
    themes: [
      ["01", "Crags & trips", "French cliffs, forest blocs and road-trip notes."],
      ["02", "Technique & training", "Movement ideas to test on the wall and outside."],
      ["03", "Gear notes", "Practical observations from real climbing days."],
      ["04", "Climbing culture", "People, rituals and stories from the community."],
    ],
    quote: "The best beta still leaves room for your own discovery.",
    aboutKicker: "ABOUT THE PROJECT",
    aboutTitle: "A climbing journal built by curiosity.",
    aboutBody: "Grip Theory by Jyo starts with a favourite hobby and a simple idea: collect useful, honest and inspiring climbing content in one place. From a new crag in France to the piece of gear that quietly improves a day out, every subject has a place here.",
    aboutNote: "New stories will be added as the project grows.",
    safety: "Climbing involves risk. Conditions and access rules change—check local information, use appropriate equipment and climb within your experience.",
    footerLine: "Climb curious. Leave the rock better.",
    photoCredit: "Stock photography via Unsplash",
    privacy: "Privacy policy",
    empty: "More stories are being chalked up for this theme.",
  },
  fr: {
    nav: ["Journal", "Thèmes", "À propos"],
    eyebrow: "ESCALADE · FRANCE · CARNETS DE TERRAIN",
    title: "Trouvez votre prochaine ligne.",
    intro: "Récits, guides pratiques et notes matériel pour celles et ceux qui préfèrent être dehors.",
    cta: "Explorer le journal",
    switchLabel: "Read in English",
    imageAlt: "Un grimpeur évoluant sur une paroi rocheuse ensoleillée",
    imageNote: "01 — GRIMPER AVEC INTENTION",
    journalKicker: "SUR LE TERRAIN",
    journalTitle: "La France verticale, une histoire à la fois.",
    journalIntro: "Des exemples pour commencer. Bientôt, vous retrouverez ici les voies, apprentissages, découvertes matériel et journées de grimpe de Jyo.",
    filters: { all: "Tout", places: "Spots", practice: "Pratique", gear: "Matériel" },
    readTime: "MIN DE LECTURE",
    cards: [
      {
        category: "places" as Category,
        tag: "BLOC · FONTAINEBLEAU",
        title: "Votre premier week-end à Fontainebleau",
        body: "Un plan simple pour choisir un circuit, préparer les crash pads et respecter le grès.",
        time: "6",
        image: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?auto=format&fit=crop&w=1100&q=84",
        alt: "Grimpeur sur un bloc au cœur de la forêt",
      },
      {
        category: "practice" as Category,
        tag: "CARNET DE VOIE · VERDON",
        title: "Verdon : penser au-delà de la voie",
        body: "Le vide, l'approche, l'eau et le retour : ces détails qui construisent une belle journée au-dessus des gorges.",
        time: "8",
        image: "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=1100&q=84",
        alt: "Grimpeur en hauteur sur une paroi de montagne",
      },
      {
        category: "gear" as Category,
        tag: "LISTE MATÉRIEL · CALANQUES",
        title: "Du calcaire face à la Méditerranée",
        body: "Ce qui mérite une place dans le sac quand le soleil, le rocher abrasif et l'approche font partie de la voie.",
        time: "5",
        image: "https://images.unsplash.com/photo-1508287459906-37445322fdf6?auto=format&fit=crop&w=1100&q=84",
        alt: "Grimpeur sur une voie extérieure raide",
      },
    ],
    themesKicker: "TOUTE LA PAROI",
    themesTitle: "Toute l'escalade, sous toutes ses formes.",
    themesIntro: "Le journal passe librement d'une discipline à l'autre, d'un spot à l'autre et s'attarde sur les détails qui rendent une session mémorable.",
    themes: [
      ["01", "Falaises & voyages", "Falaises françaises, blocs en forêt et carnets de route."],
      ["02", "Technique & entraînement", "Des idées de mouvement à tester en salle et dehors."],
      ["03", "Notes matériel", "Des observations pratiques issues des journées de grimpe."],
      ["04", "Culture grimpe", "Les personnes, rituels et histoires de la communauté."],
    ],
    quote: "Le meilleur conseil laisse toujours une place à votre propre découverte.",
    aboutKicker: "À PROPOS DU PROJET",
    aboutTitle: "Un journal d'escalade guidé par la curiosité.",
    aboutBody: "Grip Theory by Jyo part d'une passion et d'une idée simple : réunir des contenus utiles, sincères et inspirants autour de l'escalade. D'une nouvelle falaise en France au matériel qui améliore discrètement une sortie, tous les sujets ont leur place ici.",
    aboutNote: "De nouvelles histoires viendront enrichir le projet.",
    safety: "L'escalade comporte des risques. Les conditions et règles d'accès évoluent : consultez les informations locales, utilisez un équipement adapté et grimpez selon votre expérience.",
    footerLine: "Grimpez curieux. Respectez le rocher.",
    photoCredit: "Photographies issues d'Unsplash",
    privacy: "Confidentialité",
    empty: "D'autres histoires sont en préparation pour ce thème.",
  },
};

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [filter, setFilter] = useState<Category>("all");
  const copy = content[language];
  const filteredCards = filter === "all" ? copy.cards : copy.cards.filter((card) => card.category === filter);

  const switchLanguage = () => {
    const next = language === "en" ? "fr" : "en";
    setLanguage(next);
    document.documentElement.lang = next;
  };

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Grip Theory by Jyo home">
          <span className="brand-mark">GT</span>
          <span><strong>Grip Theory</strong><small>BY JYO</small></span>
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#journal">{copy.nav[0]}</a>
          <a href="#themes">{copy.nav[1]}</a>
          <a href="#about">{copy.nav[2]}</a>
        </nav>
        <button className="language-toggle" type="button" onClick={switchLanguage} aria-label={copy.switchLabel}>
          <span className={language === "en" ? "active" : ""}>EN</span>
          <span aria-hidden="true">/</span>
          <span className={language === "fr" ? "active" : ""}>FR</span>
        </button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="hero-intro">{copy.intro}</p>
          <a className="primary-cta" href="#journal">{copy.cta}<span aria-hidden="true">↘</span></a>
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src="https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1800&q=88" alt={copy.imageAlt} />
          <div className="route-line" aria-hidden="true" />
          <p className="image-note">{copy.imageNote}</p>
        </div>
      </section>

      <section className="journal section" id="journal">
        <div className="section-heading">
          <div><p className="eyebrow">{copy.journalKicker}</p><h2>{copy.journalTitle}</h2></div>
          <p>{copy.journalIntro}</p>
        </div>
        <div className="filter-row" aria-label="Filter journal stories">
          {(Object.keys(copy.filters) as Category[]).map((key) => (
            <button key={key} type="button" className={filter === key ? "active" : ""} onClick={() => setFilter(key)}>
              {copy.filters[key]}
            </button>
          ))}
        </div>
        <div className="story-grid" aria-live="polite">
          {filteredCards.map((card, index) => (
            <article className="story-card" key={card.title}>
              <div className="story-image-wrap">
                <img src={card.image} alt={card.alt} loading="lazy" />
                <span className="story-number">0{index + 1}</span>
              </div>
              <div className="story-meta"><span>{card.tag}</span><span>{card.time} {copy.readTime}</span></div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <span className="coming-soon">COMING SOON <span aria-hidden="true">↗</span></span>
            </article>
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
              <span>{number}</span><h3>{title}</h3><p>{description}</p><span aria-hidden="true">↗</span>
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
        <div className="about-stamp" aria-hidden="true"><span>GRIP</span><span>THEORY</span><small>FR · 2026</small></div>
        <div className="about-copy">
          <p className="eyebrow">{copy.aboutKicker}</p>
          <h2>{copy.aboutTitle}</h2>
          <p>{copy.aboutBody}</p>
          <p className="about-note">{copy.aboutNote}</p>
        </div>
      </section>

      <div className="safety-note"><span aria-hidden="true">!</span><p>{copy.safety}</p></div>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark">GT</span><span><strong>Grip Theory</strong><small>BY JYO</small></span></a>
        <p>{copy.footerLine}</p>
        <div className="footer-links">
          <a href="https://unsplash.com/s/photos/rock-climbing" target="_blank" rel="noreferrer">{copy.photoCredit} ↗</a>
          <a href="./privacy.html">{copy.privacy}</a>
        </div>
      </footer>
    </main>
  );
}
