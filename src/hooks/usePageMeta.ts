import { useEffect } from "react";
import { SITE_URL } from "../utils/contact";

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

export function usePageMeta(title: string, description: string, index = true) {
  useEffect(() => {
    const fullTitle = `${title} | Universal Graphic Services`;
    const url = SITE_URL + window.location.pathname;
    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("name", "robots", index ? "index,follow" : "noindex");
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = url;
  }, [title, description, index]);
}
