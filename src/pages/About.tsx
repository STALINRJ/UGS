import { aboutIntro, clients, qcis } from "../data/about";
import { usePageMeta } from "../hooks/usePageMeta";
/* Approved copy from commit b939a21. Do not edit the wording. */
export default function About() {
  usePageMeta("About", "Universal Graphic Services is a Bangalore-based technical partner to the prepress industry.");
  return (
    <>
      <div className="wrap page">
        <h1 tabIndex={-1}>Your Trusted Partner in Prepress Technology.</h1>
        <p className="lead">{aboutIntro}</p>
        <div className="split">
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
          <div>
            <h2 className="h3">Who we work with</h2>
            <ul className="ruled">{clients.map((client) => <li key={client}>{client}</li>)}</ul>
          </div>
        </div>
      </div>
      <section className="section tinted">
        <div className="wrap">
          <h2>How we work: QCIS</h2>
          <p className="lead">Four principles behind every recommendation we make.</p>
          <dl className="qcis">
            {qcis.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.desc}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
