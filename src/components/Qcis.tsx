import { about, qcis } from "../data/about";

export default function Qcis() {
  return (
    <div className="qcis-panel">
      <p className="mono red">Our core philosophy — QCIS</p>
      <h3 className="h-md">{about.qcisIntro}</h3>
      <dl className="qcis">
        {qcis.map((item) => (
          <div key={item.title}>
            <span className="letter" aria-hidden="true">{item.title[0]}</span>
            <dt>{item.title}</dt>
            <dd>{item.desc}</dd>
          </div>
        ))}
      </dl>
      <p className="qcis-end">{about.qcisOutro}</p>
    </div>
  );
}
