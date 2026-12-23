import type { ReactNode } from "react";

interface Props { title: ReactNode; lead?: string; image: string }

/** The dark banner at the top of every page except Home and product pages. */
export default function PageHead({ title, lead, image }: Props) {
  return (
    <div className="page-head" style={{ backgroundImage: `url(${image})` }}>
      <div className="wrap">
        <h1 tabIndex={-1}>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </div>
  );
}
