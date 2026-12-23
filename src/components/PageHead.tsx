import type { ReactNode } from "react";
import hero from "../assets/hero.webp";

interface Props { label: string; title: string; lead?: string; children?: ReactNode }

/** The dark banner at the top of the inner pages. */
export default function PageHead({ label, title, lead, children }: Props) {
  return (
    <section className="page-head">
      <img src={hero} alt="" />
      <div className="wrap">
        <div>
          <p className="chip glass"><i aria-hidden="true" />{label}</p>
          <h1 tabIndex={-1}>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
