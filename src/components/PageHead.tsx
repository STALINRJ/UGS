import type { ReactNode } from "react";
import heroPhone from "../assets/hero-phone.webp";
import hero from "../assets/hero.webp";

interface Props { label: string; title: string; lead?: string; children?: ReactNode }

/** The dark banner at the top of the inner pages. */
export default function PageHead({ label, title, lead, children }: Props) {
  return (
    <section className="page-head">
      <picture>
        <source media="(max-width: 699px)" srcSet={heroPhone} />
        <img src={hero} alt="" />
      </picture>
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
