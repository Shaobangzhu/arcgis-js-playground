import { lazy, Suspense, useState } from "react";

// Load the ArcGIS implementation only when requested.
const WebMap = lazy(() => import("./WebMap"));

export default function Tutorial() {
  const [showMap, setShowMap] = useState(false);

  return (
    <div>
      <p>
        Explore parks and trails in the Santa Monica Mountains using a
        preconfigured ArcGIS Online web map.
      </p>

      <p>Loading the map connects to external ArcGIS services.</p>

      <button type="button" onClick={() => setShowMap((current) => !current)}>
        {showMap ? "Unload web map" : "Load web map"}
      </button>

      {showMap && (
        <Suspense fallback={<p role="status">Loading map component...</p>}>
          <WebMap />
        </Suspense>
      )}
    </div>
  );
}
