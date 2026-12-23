import { ArrowRight } from "lucide-react";
import { about } from "../data/about";
import { Link } from "../router";
import Qcis from "./Qcis";

/** The full About text. On Home, phones show a shorter version with a link to the About page. */
export default function AboutContent({ onHome = false }: { onHome?: boolean }) {
  return (
    <div className={onHome ? "about on-home" : "about"}>
      <div className="about-top">
        {onHome ? (
          <div>
            <p className="chip">About Us</p>
            <h2>{about.title}</h2>
          </div>
        ) : (
          <h2>Who we are</h2>
        )}
        <div className="box">
          <p className="strong">{about.intro[0]}</p>
          <p>{about.intro[1]}</p>
        </div>
      </div>
      <div className="two wide-only">
        <div className="box">
          <p className="mono red">Engineering depth</p>
          <h3 className="h-md">Our Expertise</h3>
          {about.expertise.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="box">
          <p className="mono red">Service standard</p>
          <h3 className="h-md">Our Commitment</h3>
          <p>{about.commitment[0]}</p>
          <p className="strong">{about.commitment[1]}</p>
        </div>
      </div>
      <Qcis />
      <div className="three">
        <div className="box small-box wide-only"><p className="mono">Direction</p><h3>Our Vision</h3><p>{about.vision}</p></div>
        <div className="box small-box wide-only"><p className="mono">Purpose</p><h3>Our Mission</h3><p>{about.mission}</p></div>
        <div className="box small-box ink"><p className="mono coral">Partnership</p><h3 className="caps">Let us grow together</h3><p>{about.closing}</p></div>
      </div>
      {onHome && (
        <Link className="button dark phone-link" href="/about">Read more about UGS <ArrowRight size={18} aria-hidden="true" /></Link>
      )}
    </div>
  );
}
