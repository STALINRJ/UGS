import { useEffect, useRef } from "react";
import { drawDots, makeGrid, pixelRatio, sampleFigure } from "../halftone/engine";
import type { Figure } from "../halftone/figures";
import { prefersReducedMotion } from "../utils/motion";

interface Props {
  figure: Figure;
  colour?: string;
  className?: string;
}

/** Decorative halftone drawing. The dots grow once, when it first scrolls into view. */
export default function Halftone({ figure, colour = "#101113", className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let frame = 0;
    let lastWidth = 0;
    let lastHeight = 0;
    let render: (scale: number) => void = () => undefined;

    const prepare = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height || (width === lastWidth && height === lastHeight)) return;
      lastWidth = width;
      lastHeight = height;
      cancelAnimationFrame(frame);
      const ratio = pixelRatio();
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const step = Math.max(4, Math.min(11, width / 46));
      const grid = makeGrid(width, height, step);
      const size = Math.min(width * 0.86, height * 1.2);
      const radii = sampleFigure(figure, width, height, grid, step, [
        (width - size) / 2, (height - size * 0.75) / 2, size,
      ]);
      render = (scale) => {
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        context.clearRect(0, 0, width, height);
        drawDots(context, grid, radii, scale, colour);
      };
      render(1);
    };

    const grow = () => {
      let started: number | undefined;
      const tick = (time: number) => {
        started ??= time;
        const progress = Math.min(1, (time - started) / 650);
        render(1 - (1 - progress) ** 3);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    prepare();
    const resizing = new ResizeObserver(prepare);
    resizing.observe(canvas);
    const entering = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        entering.disconnect();
        if (!prefersReducedMotion()) grow();
      },
      { threshold: 0.15 },
    );
    entering.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      entering.disconnect();
    };
  }, [figure, colour]);

  return <canvas ref={ref} className={`halftone ${className}`} aria-hidden="true" />;
}
