const clients = [
  "Prepress departments",
  "Commercial printers",
  "Newspaper publishers",
  "Print service providers",
];

const qcis = [
  { letter: "Q", title: "Quality", desc: "Dependable products and services that meet customer expectations." },
  { letter: "C", title: "Cost", desc: "Practical solutions that deliver value and control operating costs." },
  { letter: "I", title: "Innovation", desc: "Using suitable new technology to improve performance." },
  { letter: "S", title: "Sustainability", desc: "Extending equipment life and using resources efficiently." },
];

export default function WhyUs() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-grid">
          <div>
            <h2 id="about-title">Your Trusted Partner in Prepress Technology.</h2>
            <div className="clients">
            <h3>Who we work with</h3>
            <ul>
              {clients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          </div>
          <div className="about-copy">
            <p>
              Universal Graphic Services is a Bangalore-based technical partner to the prepress industry, with nearly
              two decades of experience in imaging technology.
            </p>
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

        <div className="qcis">
          <h3>How we work: QCIS</h3>
          <p>Four principles behind every recommendation we make.</p>
          <dl>
            {qcis.map((q) => (
              <div key={q.letter} data-letter={q.letter}>
                <dt>{q.title}</dt>
                <dd>{q.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
