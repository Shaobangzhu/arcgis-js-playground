import { createBrowserRouter } from "react-router-dom";
import { App } from "./App";
import { HelloMapLab } from "../labs/01-hello-map/HelloMapLab";
import { GraphicsGeometriesLab } from "../labs/02-graphics-geometries/GraphicsGeometriesLab";
import { FeatureLayerLab } from "../labs/03-feature-layer/FeatureLayerLab";
import { MapViewVsSceneViewLab } from "../labs/04-mapview-vs-sceneview/MapViewVsSceneViewLab";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "labs/01-hello-map", element: <HelloMapLab /> },
      { path: "labs/02-graphics-geometries", element: <GraphicsGeometriesLab /> },
      { path: "labs/03-feature-layer", element: <FeatureLayerLab /> },
      { path: "labs/04-mapview-vs-sceneview", element: <MapViewVsSceneViewLab /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
