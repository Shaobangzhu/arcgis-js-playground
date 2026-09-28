import { useEffect, useRef } from "react";

export function HelloMapLab() {
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // TODO: Create a Map and MapView using mapContainerRef.current as the container.
    // TODO: Return a cleanup function that calls view.destroy() when the component unmounts.
    // Keeping view cleanup beside the view creation makes React's lifecycle explicit.
    void mapContainerRef;
  }, []);

  return (
    <section className="lab-page" aria-labelledby="lab-title">
      <p className="eyebrow">Fundamentals</p>
      <h1 id="lab-title">01 — Hello Map</h1>
      <p>Build the smallest useful ArcGIS map while understanding its lifecycle.</p>
      <h2>Learning objectives</h2>
      <ul>
        <li>Create an ArcGIS `Map`.</li>
        <li>Attach a `MapView` to a DOM container.</li>
        <li>Select and inspect a basemap.</li>
        <li>Clean up the view when React unmounts.</li>
      </ul>
      <div className="map-placeholder" ref={mapContainerRef}>
        MapView container — implementation TODO
      </div>
    </section>
  );
}
