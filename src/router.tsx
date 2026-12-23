import { flushSync } from "react-dom";
import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

/** The one-file preview has no server, so it keeps its address after a # instead. */
const standalone = import.meta.env.MODE === "standalone";
/** False while the build is writing the pages to HTML files. */
const inBrowser = typeof window !== "undefined";
let standaloneUrl = inBrowser && window.location.hash.startsWith("#/") ? window.location.hash.slice(1) : "/";
let buildPath = "/";
/** Used by the build only: picks the page to write. */
export const setBuildPath = (path: string) => { buildPath = path; };

const NAVIGATE = "ugs:navigate";
let lastAction: "push" | "pop" = "pop";

if (inBrowser) window.addEventListener("popstate", () => {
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

/** What the ready-made HTML was written with: the page, without any filters in the address. */
const builtSnapshot = () => !inBrowser ? buildPath : standalone ? standaloneUrl : window.location.pathname;

export const wasPushed = () => lastAction === "push";

export function useRoute() {
  const url = useSyncExternalStore(subscribe, snapshot, builtSnapshot);
  const [pathname, search = ""] = url.split("?");
  return { path: pathname.replace(/\/+$/, "") || "/", params: new URLSearchParams(search) };
}

/** Changes the address at once, then draws the page. Where the browser has its own page
    transition, the page is drawn inside it, so a product photo grows into its page. */
export function navigate(to: string, { replace = false, toTop = false } = {}) {
  const from = snapshot().split("?")[0];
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

  const draw = () => {
    flushSync(() => window.dispatchEvent(new Event(NAVIGATE)));
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
    else if (toTop) window.scrollTo(0, 0);
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("startViewTransition" in document && !still && from !== page.split("?")[0]) document.startViewTransition(draw);
  else draw();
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
