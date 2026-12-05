import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Tutorial } from "../data/tutorialRegistry";

type TutorialLayoutProps = {
  tutorial: Tutorial;
  children: ReactNode;
};

export function TutorialLayout({ tutorial, children }: TutorialLayoutProps) {
  return (
    <article aria-labelledby="tutorial-title">
      <header className="tutorial-header">
        <Link className="back-link" to="/">Back to home</Link>
        <p className="eyebrow">{tutorial.id}</p>
        <h1 id="tutorial-title">{tutorial.title}</h1>
        <p>{tutorial.description}</p>
        <a href={tutorial.sourceUrl}>Official tutorial source</a>
      </header>
      <div className="tutorial-content">{children}</div>
    </article>
  );
}
