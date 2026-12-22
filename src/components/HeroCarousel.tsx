import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categoryPath, productByTitle, productPath } from "../data/catalogue";
import { HalftoneStage, type Scene } from "../halftone/engine";
import { Link } from "../router";
import { swipeHandlers } from "../utils/motion";
import FitText from "./FitText";

interface Slide {
  lines: string[];
  text: string;
  link: { label: string; href: string };
  tone: "silver" | "oxblood" | "white";
  scene: Scene;
  /** Optional transparent cut-out (WebP or PNG). It fades in over the halftone once supplied. */
  photo?: { src: string; alt: string };
}

const cron = productByTitle("CRON CTP — H Series");

const slides: Slide[] = [
  {
    lines: ["Prepress", "equipment.", "Engineering", "support."],
    text: "CTP machines, spares and consumables for printers.",
    link: { label: "Enter the showroom", href: "/products" },
    tone: "silver",
    scene: {
      figure: "mark",
      colour: "#d30d17",
      box: (w) => (w >= 900 ? [w * 0.42, -10, w * 0.62] : [w * 0.02, -6, w * 1.04]),
    },
  },
  {
    lines: ["CRON CTP", "H Series"],
    text: "Brand new. Ask UGS to confirm availability, specifications and compatibility.",
    link: { label: "View this machine", href: cron ? productPath(cron) : categoryPath("CTP") },
    tone: "oxblood",
    scene: {
      figure: "platesetter",
      colour: "#a9b0b5",
      box: (w) => (w >= 900 ? [w * 0.4, 70, w * 0.6] : [w * 0.04, 30, w * 1.12]),
    },
  },
  {
    lines: ["Check the fit", "before you", "order."],
    text: "Send the machine make, model and part number so we can check compatibility.",
    link: { label: "See spare parts", href: categoryPath("SPARE PARTS") },
    tone: "white",
    scene: {
      figure: "gear",
      colour: "#101113",
      box: (w) => (w >= 900 ? [w * 0.46, 30, w * 0.6] : [w * 0.02, 40, w * 1.08]),
    },
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [moved, setMoved] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HalftoneStage | null>(null);
  const current = useRef(0);
  const slide = slides[index];

  const go = (next: number) => {
    setMoved(true);
    setIndex((next + slides.length) % slides.length);
  };
  const swipe = useMemo(
    () =>
      swipeHandlers((direction) => {
        setMoved(true);
        setIndex((value) => (value + direction + slides.length) % slides.length);
      }),
    [],
  );

  useEffect(() => {
    if (!canvas.current) return;
    const element = canvas.current;
    const instance = new HalftoneStage(element);
    stage.current = instance;
    let size = "";
    const observer = new ResizeObserver(() => {
      const next = `${element.clientWidth}x${element.clientHeight}`;
      if (next === size) return;
      const first = size === "";
      size = next;
      instance.resize();
      instance.show(slides[current.current].scene, !first);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      instance.destroy();
      stage.current = null;
    };
  }, []);

  useEffect(() => {
    if (current.current === index) return;
    current.current = index;
    stage.current?.show(slides[index].scene);
  }, [index]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  };

  return (
    <section
      className={`hero tone-${slide.tone}`}
      aria-roledescription="carousel"
      aria-label="Featured"
      onKeyDown={onKeyDown}
      {...swipe}
    >
      <canvas ref={canvas} aria-hidden="true" />
      {slide.photo && <img key={slide.photo.src} className="hero-photo" src={slide.photo.src} alt={slide.photo.alt} />}
      <div className="wrap hero-inner">
        <div className="hero-slide" key={index}>
          <FitText lines={slide.lines} />
          <p>{slide.text}</p>
          <Link className="button" href={slide.link.href}>{slide.link.label}</Link>
        </div>
        <div className="hero-controls">
          <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          {slides.map((item, position) => (
            <button
              key={item.lines[0]}
              type="button"
              className="dot"
              aria-label={`Slide ${position + 1}`}
              aria-pressed={position === index}
              onClick={() => go(position)}
            />
          ))}
          <button type="button" aria-label="Next slide" onClick={() => go(index + 1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{moved ? `Slide ${index + 1} of ${slides.length}` : ""}</p>
    </section>
  );
}
