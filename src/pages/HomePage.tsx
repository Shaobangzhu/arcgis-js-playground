import { Link } from "react-router-dom";
import { learningModules, plannedTutorialCount } from "../data/learningModules";
import { tutorialPath, type Tutorial } from "../data/tutorialRegistry";

type HomePageProps = {
  tutorials: readonly Tutorial[];
};

export function HomePage({ tutorials }: HomePageProps) {
  return (
    <div className="dashboard">
      <header className="hero">
        <h1>ArcGIS JavaScript Playground</h1>
        <p className="hero__subtitle">React 19 · TypeScript · ArcGIS Maps SDK for JavaScript 5.2</p>
        <p className="overall-progress">
          <strong>{tutorials.length}/{plannedTutorialCount}</strong> tutorials completed
        </p>
      </header>
      <div className="learning-modules">
        {learningModules.map((module) => {
          const implemented = tutorials.filter((tutorial) => tutorial.module === module.id);

          return (
            <section key={module.id} className="learning-module" aria-labelledby={module.id}>
              <h2 id={module.id}>{module.title}</h2>
              <p className="module-progress">{implemented.length}/{module.tutorialIds.length} completed</p>
              {implemented.length === 0 ? (
                <p className="module-empty">No tutorials have been implemented yet.</p>
              ) : (
                <ul className="tutorial-list">
                  {implemented.map((tutorial) => (
                    <li key={tutorial.id} className="tutorial-card">
                      <h3>
                        <Link to={tutorialPath(tutorial.id)}>{tutorial.id} · {tutorial.title}</Link>
                      </h3>
                      <p>{tutorial.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
