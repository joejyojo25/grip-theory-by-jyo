import { useEffect } from "react";

const SITE = "https://joejyojo25.github.io/grip-theory-by-jyo/";
const DEFAULT_IMAGE = `${SITE}og.png`;

function setMeta(selector: string, value: string, attribute: "name" | "property" = "name") {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, selector);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export function setPageMeta({
  title,
  description,
  image = DEFAULT_IMAGE,
  url = SITE,
}: {
  title: string;
  description?: string;
  image?: string;
  url?: string;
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
}

export function useDocumentTitle(title: string, description?: string, image?: string, url?: string) {
  useEffect(() => {
    setPageMeta({
      title,
      description,
      image: image ?? DEFAULT_IMAGE,
      url: url ?? SITE,
    });
  }, [title, description, image, url]);
}
