import { useLayoutEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils/motion";

interface Props {
  lines: string[];
  as?: "h1" | "h2" | "p";
  max?: number;
  animate?: boolean;
}

/** Sets every line to the same measure by changing the width of the letters, like wood type on a poster. */
export default function FitText({ lines, as = "h2", max = 230, animate = true }: Props) {
  const Tag = as as "h1";
  const ref = useRef<HTMLHeadingElement>(null);
  const text = lines.join("|");

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const spans = Array.from(element.children) as HTMLElement[];
    let lastWidth = 0;
    let active = true;

    const fit = () => {
      const width = element.clientWidth;
      if (!width) return;
      lastWidth = width;
      element.style.fontSize = "100px";
      spans.forEach((span) => (span.style.fontStretch = "62%"));
      const widest = Math.max(...spans.map((span) => span.offsetWidth));
      const limit = window.innerWidth >= 900 ? max : 150;
      element.style.fontSize = `${Math.min((width / widest) * 98, limit)}px`;
      spans.forEach((span) => {
        let low = 62;
        let high = 125;
        for (let pass = 0; pass < 7; pass++) {
          const middle = (low + high) / 2;
          span.style.fontStretch = `${middle}%`;
          if (span.offsetWidth > width) high = middle;
          else low = middle;
        }
        span.style.fontStretch = `${low}%`;
      });
    };

    fit();
    if (animate && !prefersReducedMotion()) {
      spans.forEach((span, index) =>
        span.animate(
          [
            { fontStretch: "62%", clipPath: "inset(0 0 100% 0)", transform: "translateY(35%)" },
            { fontStretch: span.style.fontStretch, clipPath: "inset(-10% -5% -20% -5%)", transform: "none" },
          ],
          { duration: 850, delay: index * 80, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" },
        ),
      );
    }
    const observer = new ResizeObserver(() => {
      if (element.clientWidth !== lastWidth) fit();
    });
    observer.observe(element);
    void document.fonts.ready.then(() => active && fit());
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [text, max, animate]);

  return (
    <Tag ref={ref} className="fit" tabIndex={as === "h1" ? -1 : undefined}>
      {lines.map((line) => <span key={line}>{line} </span>)}
    </Tag>
  );
}
