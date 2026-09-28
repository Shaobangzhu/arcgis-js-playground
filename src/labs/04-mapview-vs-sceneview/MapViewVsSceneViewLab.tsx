export function MapViewVsSceneViewLab() {
  return (
    <section className="lab-page" aria-labelledby="lab-title">
      <p className="eyebrow">3D visualization</p>
      <h1 id="lab-title">04 — MapView vs SceneView</h1>
      <p>Use the same map model to compare the responsibilities of 2D and 3D views.</p>
      <h2>Learning objectives</h2>
      <ul>
        <li>Create a MapView and a SceneView.</li>
        <li>Understand the shared Map model.</li>
        <li>Compare 2D and 3D visualization choices.</li>
        <li>Destroy each view during component cleanup.</li>
      </ul>
      <div className="map-placeholder">MapView / SceneView containers — implementation TODO</div>
      {/* TODO: Create the shared Map, then attach one view at a time while learning. */}
    </section>
  );
}
