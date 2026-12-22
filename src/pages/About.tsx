import FitText from "../components/FitText";
import { usePageMeta } from "../hooks/usePageMeta";
/* Approved copy from src/components/WhyUs.tsx at commit b939a21. Do not edit the wording. */
const clients = ["Prepress departments", "Commercial printers", "Newspaper publishers", "Print service providers"];
const qcis = [
  { letter: "Q", title: "Quality", desc: "Dependable products and services that meet customer expectations." },
  { letter: "C", title: "Cost", desc: "Practical solutions that deliver value and control operating costs." },
  { letter: "I", title: "Innovation", desc: "Using suitable new technology to improve performance." },
  { letter: "S", title: "Sustainability", desc: "Extending equipment life and using resources efficiently." },
];
export default function About() {
  usePageMeta("About", "Universal Graphic Services is a Bangalore-based technical partner to the prepress industry.");
  return (
    <>
      <section className="page-top band white">
        <div className="wrap">
          <FitText as="h1" lines={["Your Trusted", "Partner in", "Prepress", "Technology."]} max={210} />
          <p className="statement about-intro">
            Universal Graphic Services is a Bangalore-based technical partner to the prepress industry, with nearly
            two decades of experience in imaging technology.
          </p>
        </div>
      </section>
      <section className="band">
        <div className="wrap offset">
          <div>
            <h2 className="small">Who we work with</h2>
            <ul className="clients">{clients.map((client) => <li key={client}>{client}</li>)}</ul>
          </div>
          <div className="prose">
            <p>
              Prepress is everything that prepares a job before it reaches the press. A central part of it is
              computer-to-plate: the equipment, software and consumables that turn a digital file into printing
              plates. We cover all of it, from hardware and software to consumables, technical support and system
              modernisation.
            </p>
            <p>
              Our engineering team works on installation, maintenance, troubleshooting, repair and upgrades. We know
              what a stopped plate line costs a pressroom, so we look for the fix that gets you running and keeps you
              running.
            </p>
          </div>
        </div>
      </section>
      <section className="band white">
        <div className="wrap">
          <h2>How we work: QCIS</h2>
          <p className="lead">Four principles behind every recommendation we make.</p>
          <div className="register" aria-hidden="true">{qcis.map((item) => <span key={item.letter}>{item.letter}</span>)}</div>
          <dl className="qcis">
            {qcis.map((item) => <div key={item.letter}><dt>{item.title}</dt><dd>{item.desc}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
