import hero from "../assets/hero.webp";
import PageHead from "../components/PageHead";
import Qcis from "../components/Qcis";
import { about } from "../data/about";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta("About us", "Universal Graphic Services serves the prepress industry with nearly two decades of experience in imaging technology.");
  return (
    <>
      <PageHead title={<>Your Trusted Partner in <em>Prepress Technology</em></>} image={hero} />
      <section className="wrap section about-intro">
        {about.intro.map((text) => <p key={text}>{text}</p>)}
      </section>
      <section className="wrap about-pair">
        <div className="panel">
          <h2>Our <em>expertise</em></h2>
          {about.expertise.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="panel">
          <h2>Our <em>commitment</em></h2>
          {about.commitment.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>
      <section className="wrap section">
        <h2>Our core philosophy: <em>QCIS</em></h2>
        <p className="lead">{about.qcisIntro}</p>
        <Qcis />
        <p className="lead">{about.qcisOutro}</p>
      </section>
      <section className="dark section">
        <div className="wrap vision">
          <div><h2>Our <em>vision</em></h2><p>{about.vision}</p></div>
          <div><h2>Our <em>mission</em></h2><p>{about.mission}</p></div>
        </div>
      </section>
      <section className="red-band">
        <div className="wrap"><h2>Let us grow together</h2><p>{about.closing}</p></div>
      </section>
    </>
  );
}
