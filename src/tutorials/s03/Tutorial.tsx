import { lazy, Suspense, useState } from "react";

// Load the GIS implementation only when requested.
const ViewWithComponents = lazy(() => import("./ViewWithComponents"));

export default function Tutorial() {
  const [showMap, setShowMap] = useState(false);

  return (
    <div>
      <p>
        Explore a web map and display its metadata using ArcGIS and Calcite
        components.
      </p>
      <p>Loading the map connects to external ArcGIS services.</p>

      <button type="button" onClick={() => setShowMap((current) => !current)}>
        {showMap ? "Unload web map" : "Load web map"}
      </button>

      {showMap && (
        <Suspense fallback={<p role="status">Loading map component...</p>}>
          <ViewWithComponents />
        </Suspense>
      )}
    </div>
  );
}
