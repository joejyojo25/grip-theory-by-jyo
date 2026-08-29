import { useEffect } from "react";
import type { Language } from "../types";
import { SITE_BASE, ogImageUrl } from "../lib/urls";

const DEFAULT_IMAGE = ogImageUrl();

function setMeta(selector: string, value: string, attribute: "name" | "property" = "name") {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, selector);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setLink(rel: string, href: string, extra?: Record<string, string>) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"][href="${href}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    el.setAttribute("href", href);
    if (extra) {
      for (const [key, value] of Object.entries(extra)) {
        el.setAttribute(key, value);
      }
    }
    document.head.appendChild(el);
  }
}

function clearLink(rel: string, excludeHref?: string) {
  document.head
    .querySelectorAll<HTMLLinkElement>(`link[rel="${rel}"]`)
    .forEach((el) => {
      if (!excludeHref || el.getAttribute("href") !== excludeHref) {
        el.remove();
      }
    });
}

export function setPageMeta({
  title,
  description,
  image = DEFAULT_IMAGE,
  url,
  lang,
  alternateUrls,
}: {
  title: string;
  description?: string;
  image?: string;
  url: string;
  /** current page language, used for og:locale */
  lang?: Language;
  /**
   * Reciprocal hreflang URL map including the current page's own URL.
   * The x-default fallback is added automatically from the "en" entry.
   */
  alternateUrls?: Record<string, string>;
}) {
  document.title = title;
  if (description) {
    setMeta("description", description);
    setMeta("og:description", description, "property");
    setMeta("twitter:description", description);
  }
  setMeta("og:title", title, "property");
  setMeta("twitter:title", title);
  if (image) {
    setMeta("og:image", image, "property");
    setMeta("twitter:image", image);
  }
  setMeta("og:url", url, "property");
  setMeta("og:locale", lang === "fr" ? "fr_FR" : "en_GB", "property");
  setMeta("og:locale:alternate", lang === "fr" ? "en_GB" : "fr_FR", "property");

  // Canonical always points at the current page's own URL.
  clearLink("canonical");
  setLink("canonical", url);

  // Reciprocal hreflang cluster (including self + x-default).
  clearLink("alternate");
  if (alternateUrls) {
    for (const [code, href] of Object.entries(alternateUrls)) {
      setLink("alternate", href, { hreflang: code });
    }
    const fallback = alternateUrls.en ?? alternateUrls[Object.keys(alternateUrls)[0]];
    if (fallback) {
      setLink("alternate", fallback, { hreflang: "x-default" });
    }
  }
}

export function useDocumentTitle(opts: {
  title: string;
  description?: string;
  image?: string;
  url: string;
  lang?: Language;
  alternateUrls?: Record<string, string>;
}) {
  const { title, description, image, url, lang, alternateUrls } = opts;
  useEffect(() => {
    setPageMeta({ title, description, image, url, lang, alternateUrls });
  }, [title, description, image, url, lang, alternateUrls]);
}

export { SITE_BASE };
