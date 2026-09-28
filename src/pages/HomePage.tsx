import { LabCard } from "../components/LabCard/LabCard";
import { labs } from "../data/labs";

export function HomePage() {
  return (
    <section aria-labelledby="page-title">
      <div className="hero">
        <p className="eyebrow">Learning environment</p>
        <h1 id="page-title">ArcGIS JavaScript Playground</h1>
        <p className="hero__subtitle">
          Hands-on experiments with ArcGIS Maps SDK for JavaScript, React, TypeScript, 2D/3D
          visualization, spatial analysis, and Esri web technologies.
        </p>
      </div>
      <section aria-labelledby="labs-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Start small</p>
            <h2 id="labs-title">Initial labs</h2>
          </div>
          <p>{labs.length} planned exercises</p>
        </div>
        <div className="lab-grid">
          {labs.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
        </div>
      </section>
    </section>
  );
}
