import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

/** The one-file preview has no server, so it keeps its address after a # instead. */
const standalone = import.meta.env.MODE === "standalone";
let standaloneUrl = window.location.hash.startsWith("#/") ? window.location.hash.slice(1) : "/";

const NAVIGATE = "ugs:navigate";
let lastAction: "push" | "pop" = "pop";

window.addEventListener("popstate", () => {
  lastAction = "pop";
  if (window.location.hash.startsWith("#/")) standaloneUrl = window.location.hash.slice(1);
  else if (!window.location.hash) standaloneUrl = "/";
});

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(NAVIGATE, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(NAVIGATE, callback);
  };
}

const snapshot = () => standalone ? standaloneUrl : window.location.pathname + window.location.search;

export const wasPushed = () => lastAction === "push";

export function useRoute() {
  const url = useSyncExternalStore(subscribe, snapshot);
  const [pathname, search = ""] = url.split("?");
  return { path: pathname.replace(/\/+$/, "") || "/", params: new URLSearchParams(search) };
}

export function navigate(to: string, { replace = false, toTop = false } = {}) {
  lastAction = "push";
  const [page, anchor] = to.split("#");
  if (standalone) {
    standaloneUrl = page;
    try {
      if (replace) history.replaceState(null, "", `#${page}`);
      else history.pushState(null, "", `#${page}`);
    } catch {
      // Some previews block address changes. The page still changes.
    }
  } else if (replace) history.replaceState(null, "", to);
  else history.pushState(null, "", to);
  window.dispatchEvent(new Event(NAVIGATE));
  if (toTop) window.scrollTo(0, 0);
  // Wait for the new page to be drawn before jumping to a section on it.
  if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView());
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Link({ href, onClick, ...props }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.defaultPrevented || event.button !== 0 || newTab) return;
    event.preventDefault();
    navigate(href, { toTop: true });
  };
  return <a href={standalone ? `#${href}` : href} onClick={handleClick} {...props} />;
}
