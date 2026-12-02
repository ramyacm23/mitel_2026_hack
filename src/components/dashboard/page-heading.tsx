import type { ReactNode } from "react";

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: ReactNode; description?: string; action?: ReactNode }) {
  return <div className="dashboard-page-heading"><div><p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p><h1>{title}</h1>{description ? <p className="dashboard-page-description">{description}</p> : null}</div>{action ? <div className="dashboard-page-action">{action}</div> : null}</div>;
}
