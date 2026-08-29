import { useLanguage } from "../context/useLanguage";
import { content } from "../content";

export default function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const copy = content[language];

  const switchLanguage = () => {
    setLanguage(language === "en" ? "fr" : "en");
  };

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Grip Theory by Jyo home">
        <span className="brand-mark">GT</span>
        <span>
          <strong>Grip Theory</strong>
          <small>BY JYO</small>
        </span>
      </a>
      <nav className="main-nav" aria-label="Primary navigation">
        <a href="#journal">{copy.nav[0]}</a>
        <a href="#themes">{copy.nav[1]}</a>
        <a href="#about">{copy.nav[2]}</a>
      </nav>
      <button
        className="language-toggle"
        type="button"
        onClick={switchLanguage}
        aria-label={copy.switchLabel}
      >
        <span className={language === "en" ? "active" : ""}>EN</span>
        <span aria-hidden="true">/</span>
        <span className={language === "fr" ? "active" : ""}>FR</span>
      </button>
    </header>
  );
}
