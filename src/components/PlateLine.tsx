import { useRef, useState } from "react";
import { line } from "../data/line";
import { Link } from "../router";
import { halftone } from "../utils/halftone";
import Photo from "./Photo";

/* A lit sphere made of dots: what a RIP does to a picture. */
const dots = halftone(30, 24, "#141618", (x, y) => {
  const distance = Math.hypot((x - 0.5) * 1.25, y - 0.5) / 0.46;
  return distance > 1 ? 0 : 0.18 + 0.9 * Math.min(1, Math.hypot(x - 0.38, y - 0.32) * 1.7);
});

/** Four steps in a row on desktop. On phones, one step at a time: swipe or tap a step. */
export default function PlateLine() {
  const track = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(0);
  const show = (index: number) => {
    const item = track.current?.children[index] as HTMLElement | undefined;
    if (item) track.current?.scrollTo({ left: item.offsetLeft - track.current.offsetLeft, behavior: "smooth" });
  };
  const onScroll = () => {
    const list = track.current;
    if (list) setStep(Math.min(line.length - 1, Math.round(list.scrollLeft / (list.firstElementChild as HTMLElement).offsetWidth)));
  };
  return (
    <div className="line">
      <div className="line-steps" role="group" aria-label="Steps of the plate line">
        {line.map((stage, index) => (
          <button key={stage.title} type="button" aria-label={`Step ${index + 1}: ${stage.title}`} aria-current={step === index ? "step" : undefined} className={index <= step ? "done" : ""} onClick={() => show(index)}>
            <span>{index + 1}</span>
          </button>
        ))}
      </div>
      <ol className="line-track" ref={track} onScroll={onScroll}>
        {line.map((stage, index) => (
          <li key={stage.title}>
            <div className="line-picture">
              {stage.photo ? <Photo id={stage.photo} alt="" sizes="(min-width: 1024px) 290px, 80vw" /> : <img src={dots} alt="" />}
            </div>
            <span className="line-node" aria-hidden="true">{index + 1}</span>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
            <ul className="tags">
              {stage.links.map((link) => <li key={link.label}><Link href={link.href}>{link.label}</Link></li>)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
