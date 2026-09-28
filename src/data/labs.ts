export type Lab = {
  id: string;
  title: string;
  description: string;
  category: "fundamentals" | "2d" | "3d" | "analysis" | "visualization" | "webgl";
  status: "planned" | "in-progress" | "complete";
  path: string;
};

export const labs: Lab[] = [
  {
    id: "01-hello-map",
    title: "01 — Hello Map",
    description: "Start with Map, MapView, a basemap, and the view container lifecycle.",
    category: "fundamentals",
    status: "planned",
    path: "/labs/01-hello-map",
  },
  {
    id: "02-graphics-geometries",
    title: "02 — Graphics & Geometries",
    description: "Explore points, polylines, polygons, graphics, layers, and symbols.",
    category: "2d",
    status: "planned",
    path: "/labs/02-graphics-geometries",
  },
  {
    id: "03-feature-layer",
    title: "03 — Feature Layer",
    description: "Work with feature attributes, popups, and renderer fundamentals.",
    category: "visualization",
    status: "planned",
    path: "/labs/03-feature-layer",
  },
  {
    id: "04-mapview-vs-sceneview",
    title: "04 — MapView vs SceneView",
    description: "Compare a shared Map model through intentional 2D and 3D views.",
    category: "3d",
    status: "planned",
    path: "/labs/04-mapview-vs-sceneview",
  },
];
