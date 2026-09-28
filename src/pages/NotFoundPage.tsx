import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">404</p>
      <h1 id="not-found-title">This lab does not exist yet.</h1>
      <Link to="/">Return to the lab list</Link>
    </section>
  );
}
