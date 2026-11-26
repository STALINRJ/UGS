import Categories from "./Categories";

/** The prepress chain UGS works on, drawn along the same sweep as the logo mark. */
const stops = [
  { x: 50, y: 334, label: "Job file", sub: "PDF from design", lx: 50, ly: 300, anchor: "start" },
  { x: 172, y: 348, label: "RIP & workflow", sub: "Software", lx: 172, ly: 392, anchor: "middle" },
  { x: 295, y: 301, label: "CTP platesetter", sub: "Images the plate", lx: 278, ly: 254, anchor: "end" },
  { x: 400, y: 204, label: "Plate processing", sub: "Develop, wash, gum", lx: 382, ly: 160, anchor: "end" },
  { x: 485, y: 70, label: "Plate to press", sub: "Ready to print", lx: 466, ly: 40, anchor: "end" },
] as const;

function PrepressChain() {
  return (
    <figure className="chain">
      <svg viewBox="0 10 520 400" role="img" aria-labelledby="chain-title">
        <title id="chain-title">
          The prepress chain: job file, RIP and workflow software, CTP platesetter, plate processing, plate to press.
        </title>
        <path className="track" d="M40 330C200 395 380 300 500 40" />
        {stops.map((s, i) => (
          <g key={s.label}>
            <circle className={i === stops.length - 1 ? "node node-plate" : "node"} cx={s.x} cy={s.y} r={i === 2 ? 9 : 6} />
            <text className="label" x={s.lx} y={s.ly} textAnchor={s.anchor}>
              {s.label}
            </text>
            <text className="sub" x={s.lx} y={s.ly + 18} textAnchor={s.anchor}>
              {s.sub}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        UGS supplies, installs and services the equipment, software and consumables along this chain.
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero on-ink" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <h1 id="hero-title">Prepress and CTP engineering for printers.</h1>
            <p className="hero-lead">
              Universal Graphic Services is a Bangalore team with nearly two decades of experience in imaging
              technology. We supply computer-to-plate equipment, spares and consumables, and we install,
              repair and upgrade the systems you already run.
            </p>
          </div>
          <PrepressChain />
        </div>
        <Categories />
      </div>
      <svg className="hero-edge" viewBox="0 0 1440 88" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="fill" d="M0 88V70C420 92 980 86 1440 6V88Z" />
        <path className="stroke" d="M0 70C420 92 980 86 1440 6" />
      </svg>
    </section>
  );
}
