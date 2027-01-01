import { useEffect, useRef, useState, type CSSProperties } from "react";
import { line } from "../data/line";
import { Link } from "../router";
import { halftone } from "../utils/halftone";
import Photo from "./Photo";

/* A lit sphere made of dots: what a RIP does to a picture. */
const dots = halftone(30, 24, "#141618", (x, y) => {
  const distance = Math.hypot((x - 0.5) * 1.25, y - 0.5) / 0.46;
  return distance > 1 ? 0 : 0.18 + 0.9 * Math.min(1, Math.hypot(x - 0.38, y - 0.32) * 1.7);
});

const last = line.length - 1;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Four steps in a row on desktop. On phones the section holds still while you scroll, and a laser
    line uncovers one step after another. `--p` is how far along the line we are, 0 to 1, and each
    step's `--r` is how much of its picture the laser has uncovered. */
export default function PlateLine() {
  const root = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  /** How far the page scrolls while the section is held. Zero when it isn't, as on desktop. */
  const travel = () => (root.current?.offsetHeight ?? 0) - (pin.current?.offsetHeight ?? 0);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = root.current;
      const held = pin.current;
      const distance = travel();
      if (!box || !held) return;
      if (distance < 100) {
        // Desktop: the red line draws from step 1 to step 4 while the section comes up the screen.
        // It stays on with reduced motion: it is small and moves only as far as the visitor scrolls.
        const track = box.querySelector<HTMLElement>(".line-node");
        if (!track) return;
        const screen = window.innerHeight;
        box.style.setProperty("--laser", clamp((screen * 0.88 - track.getBoundingClientRect().top) / (screen * 0.46)).toFixed(4));
        return;
      }
      const top = parseFloat(getComputedStyle(held).top) || 0;
      let position = clamp((top - box.getBoundingClientRect().top) / distance) * last;
      if (still.matches) position = Math.round(position);
      box.style.setProperty("--p", String(position / last));
      box.querySelectorAll<HTMLElement>(".line-track > li").forEach((item, index) => {
        // Each picture rests for a while before the laser moves on.
        item.style.setProperty("--r", String(index ? clamp((position - index + 0.8) / 0.6) : 1));
      });
      setStep(Math.round(position));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const show = (index: number) => {
    const box = root.current;
    if (!box || !pin.current) return;
    const top = parseFloat(getComputedStyle(pin.current).top) || 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - top + (travel() * index) / last, behavior: still ? "auto" : "smooth" });
  };

  return (
    <div className="line" ref={root}>
      <div className="line-pin" ref={pin}>
        <div className="line-steps" role="group" aria-label="Steps of the plate line">
          {line.map((stage, index) => (
            <button key={stage.title} type="button" aria-label={`Step ${index + 1}: ${stage.title}`} aria-current={step === index ? "step" : undefined} className={index <= step ? "done" : ""} onClick={() => show(index)}>
              <span>{index + 1}</span>
            </button>
          ))}
        </div>
        <ol className="line-track">
          {line.map((stage, index) => (
            <li key={stage.title} className={step === index ? "is-on" : undefined} style={{ "--r": index ? 0 : 1, "--n": index } as CSSProperties}>
              <div className="line-picture">
                {stage.photo ? <Photo id={stage.photo} alt="" sizes="(min-width: 1024px) 290px, 90vw" /> : <img src={dots} alt="" />}
              </div>
              <div className="line-text">
                <span className="line-node" aria-hidden="true">{index + 1}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
                <ul className="tags">
                  {stage.links.map((link) => <li key={link.label}><Link href={link.href}>{link.label}</Link></li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
