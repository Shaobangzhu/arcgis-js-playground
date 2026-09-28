import { Link } from "react-router-dom";
import type { Lab } from "../../data/labs";

type LabCardProps = {
  lab: Lab;
};

export function LabCard({ lab }: LabCardProps) {
  return (
    <article className="lab-card">
      <div className="lab-card__meta">
        <span>{lab.category}</span>
        <span className={`status status--${lab.status}`}>{lab.status}</span>
      </div>
      <h2>{lab.title}</h2>
      <p>{lab.description}</p>
      <Link className="lab-card__link" to={lab.path}>
        Open lab <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
