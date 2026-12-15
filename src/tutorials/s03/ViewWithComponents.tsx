/// <reference types="@esri/calcite-components/types/react" />

import "@esri/calcite-components/components/calcite-shell";
import "@esri/calcite-components/components/calcite-navigation";
import "@esri/calcite-components/components/calcite-navigation-logo";
import "@esri/calcite-components/components/calcite-loader";

import "@arcgis/map-components/components/arcgis-map";
import "@arcgis/map-components/components/arcgis-legend";
import WebMap from "@arcgis/core/WebMap.js";
import type { ArcgisMap } from "@arcgis/map-components/components/arcgis-map";

import "./ViewWithComponents.css";

import { useState } from "react";

// ArcGIS Online item used by the official S03 tutorial.
const WEB_MAP_ITEM_ID = "05e015c5f0314db9a487a9b46cb37eca";

type MapMetaData = {
  title: string;
  description?: string;
  thumbnailUrl?: string;
  itemPageUrl?: string;
};

type MapState =
  | { status: "loading" }
  | { status: "ready"; metadata: MapMetaData }
  | { status: "error"; message: string };

export default function ViewWithComponents() {
  const [mapState, setMapState] = useState<MapState>({ status: "loading" });

  function handleViewReady(event: CustomEvent<void>): void {
    const mapElement = event.currentTarget as ArcgisMap | null;

    if (!mapElement?.ready) {
      return;
    }

    const map = mapElement.map;

    if (!(map instanceof WebMap)) {
      setMapState({
        status: "error",
        message: "The loaded map is not a WebMap.",
      });
      return;
    }

    const portalItem = map.portalItem;

    if (!portalItem) {
      setMapState({
        status: "error",
        message: "Web map metadata is unavailable.",
      });
      return;
    }

    const { title, snippet, thumbnailUrl, itemPageUrl } = portalItem;

    setMapState({
      status: "ready",
      metadata: {
        title: title?.trim() || "Web map",
        description: snippet?.trim() || undefined,
        thumbnailUrl: thumbnailUrl?.trim() || undefined,
        itemPageUrl: itemPageUrl?.trim() || undefined,
      },
    });
  }

  function handleViewReadyError(): void {
    setMapState({
      status: "error",
      message: "Unable to initialize the web map.",
    });
  }

  function handleLoadError(event: CustomEvent<void>): void {
    const mapElement = event.currentTarget as ArcgisMap | null;

    if (!mapElement) {
      return;
    }

    const map = mapElement.map;

    if (
      map instanceof WebMap &&
      mapElement.loadErrorSources?.some((source) => source === map)
    ) {
      setMapState({
        status: "error",
        message: "Unable to load the web map.",
      });
    }
  }

  const metadata = mapState.status === "ready" ? mapState.metadata : undefined;
  const heading = metadata?.title ?? "Web map";
  const description = metadata
    ? metadata.description
    : "Explore an ArcGIS Online web map.";

  return (
    <>
      {mapState.status === "loading" && (
        <calcite-loader
          label="Loading web map"
          text="Loading web map..."
          type="indeterminate"
        />
      )}

      {mapState.status === "error" && (
        <p role="alert">{mapState.message} Unload the map and try again.</p>
      )}

      <div className="s03-view-container">
        <calcite-shell>
          <calcite-navigation slot="header">
            <calcite-navigation-logo
              slot="logo"
              heading={heading}
              description={description}
              thumbnail={metadata?.thumbnailUrl}
              href={metadata?.itemPageUrl}
              label={
                metadata?.itemPageUrl
                  ? `Open ArcGIS Online item for ${heading}`
                  : heading
              }
              target={metadata?.itemPageUrl ? "_blank" : undefined}
              rel={metadata?.itemPageUrl ? "noopener noreferrer" : undefined}
            />
          </calcite-navigation>
          <arcgis-map
            item-id={WEB_MAP_ITEM_ID}
            onarcgisViewReadyChange={handleViewReady}
            onarcgisViewReadyError={handleViewReadyError}
            onarcgisLoadError={handleLoadError}
            aria={{
              label: heading,
              description: description ?? "",
            }}
          >
            <arcgis-legend slot="bottom-right" />
          </arcgis-map>
        </calcite-shell>
      </div>
    </>
  );
}
