import "@arcgis/map-components/components/arcgis-map";
import "@arcgis/map-components/components/arcgis-zoom";
import "@arcgis/map-components/components/arcgis-legend";

import "./WebMap.css";

// ArcGIS Online item used by the official S02 tutorial.
const WEB_MAP_ITEM_ID = "237b9584339446a0b56317b5962a4971";

export default function WebMap() {
  return (
    <div className="s02-map-container">
      <arcgis-map item-id={WEB_MAP_ITEM_ID}>
        <arcgis-zoom slot="top-left" />
        <arcgis-legend slot="bottom-right" />
      </arcgis-map>
    </div>
  );
}
