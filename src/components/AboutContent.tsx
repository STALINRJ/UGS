import { about } from "../data/about";
import Qcis from "./Qcis";

/** The full About text, exactly as supplied. */
export default function AboutContent() {
  return (
    <div className="about">
      <div className="about-intro">
        <p>{about.intro[0]}</p>
        <p>{about.intro[1]}</p>
      </div>
      <div className="about-pair">
        <section><h2 className="h-md">Our Expertise</h2>{about.expertise.map((text) => <p key={text}>{text}</p>)}</section>
        <section><h2 className="h-md">Our Commitment</h2><p>{about.commitment[0]}</p><p className="strong">{about.commitment[1]}</p></section>
      </div>
      <Qcis />
      <div className="about-pair">
        <section><h2 className="h-md">Our Vision</h2><p>{about.vision}</p></section>
        <section><h2 className="h-md">Our Mission</h2><p>{about.mission}</p></section>
      </div>
    </div>
  );
}
