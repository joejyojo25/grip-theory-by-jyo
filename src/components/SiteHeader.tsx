import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { content } from "../content";

export default function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const copy = content[language];
  const other: "en" | "fr" = language === "en" ? "fr" : "en";

  const switchLanguage = () => {
    setLanguage(other);
    const path = location.pathname.replace(/^\/[a-z]{2}(?=\/|$)/, `/${other}`);
    navigate(path);
  };

  return (
    <header className="site-header">
      <a className="brand" href={`/${language}/#top`} aria-label="Grip Theory by Jyo home">
        <span className="brand-mark">GT</span>
        <span>
          <strong>Grip Theory</strong>
          <small>BY JYO</small>
        </span>
      </a>
      <nav className="main-nav" aria-label="Primary navigation">
        <a href={`/${language}/#journal`}>{copy.nav[0]}</a>
        <a href={`/${language}/#themes`}>{copy.nav[1]}</a>
        <a href={`/${language}/#about`}>{copy.nav[2]}</a>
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
