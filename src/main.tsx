import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { LANGUAGE_STORAGE_KEY, isValidLanguage } from "./lib/language";
import "./styles.css";

function migrateLegacyHash() {
  const hash = window.location.hash ?? "";
  const postMatch = /^#\/post\/([^/?#]+)/.exec(hash);
  if (postMatch) {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const lang = isValidLanguage(stored) ? stored : "en";
    const base = window.location.pathname.replace(/\/+$/, "");
    const target = `${base}/${lang}/post/${postMatch[1]}`;
    window.history.replaceState(null, "", target);
    return;
  }
  if (hash === "#/" || hash === "#") {
    const base = window.location.pathname.replace(/\/+$/, "");
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const lang = isValidLanguage(stored) ? stored : "en";
    window.history.replaceState(null, "", `${base}/${lang}`);
  }
}

if (typeof window !== "undefined") {
  migrateLegacyHash();
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
