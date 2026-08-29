import { useLanguage } from "../context/useLanguage";
import { content } from "../content";

export default function SiteFooter({ showBrand = true }: { showBrand?: boolean }) {
  const { language } = useLanguage();
  const copy = content[language];

  return (
    <footer>
      {showBrand ? (
        <a className="brand footer-brand" href={`/${language}/#top`}>
          <span className="brand-mark">GT</span>
          <span>
            <strong>Grip Theory</strong>
            <small>BY JYO</small>
          </span>
        </a>
      ) : (
        <span aria-hidden="true" />
      )}
      <p>{copy.footerLine}</p>
      <div className="footer-links">
        <a href="https://unsplash.com/s/photos/rock-climbing" target="_blank" rel="noreferrer">
          {copy.photoCredit} ↗
        </a>
        <a href="./privacy.html">{copy.privacy}</a>
      </div>
    </footer>
  );
}
