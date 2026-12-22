import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "./utils/motion";

const NAVIGATE = "ugs:navigate";
let lastAction: "push" | "pop" = "pop";

window.addEventListener("popstate", () => {
  lastAction = "pop";
});

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(NAVIGATE, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(NAVIGATE, callback);
  };
}

const snapshot = () => window.location.pathname + window.location.search;

export const wasPushed = () => lastAction === "push";

export function useRoute() {
  const url = useSyncExternalStore(subscribe, snapshot);
  const [pathname, search = ""] = url.split("?");
  return { path: pathname.replace(/\/+$/, "") || "/", params: new URLSearchParams(search) };
}

interface NavigateOptions {
  replace?: boolean;
  animate?: boolean;
  toTop?: boolean;
}

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<unknown> };
};

/** Changes the address and, where supported, animates between the two states. */
export function navigate(to: string, { replace = false, animate = true, toTop = false }: NavigateOptions = {}) {
  const commit = () => {
    lastAction = "push";
    if (replace) history.replaceState(null, "", to);
    else history.pushState(null, "", to);
    window.dispatchEvent(new Event(NAVIGATE));
    if (toTop) window.scrollTo(0, 0);
  };
  const doc = document as TransitionDocument;
  if (!animate || prefersReducedMotion() || !doc.startViewTransition) {
    commit();
    return;
  }
  // A newer navigation cancels the older transition. That rejection is expected.
  doc.startViewTransition(() => flushSync(commit)).ready.catch(() => undefined);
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
  return <a href={href} onClick={handleClick} {...props} />;
}
