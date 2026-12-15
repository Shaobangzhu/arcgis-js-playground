import type { ComponentType } from "react";
import {
  learningModules,
  type LearningModuleId,
  type TutorialId,
} from "./learningModules";

export type Tutorial = {
  id: TutorialId;
  title: string;
  description: string;
  module: LearningModuleId;
  sourceUrl: string;
  load: () => Promise<{ default: ComponentType }>;
};

export const tutorialRegistry: readonly Tutorial[] = [
  {
    id: "S02",
    title: "Display a web map",
    description:
      "Display an ArcGIS Online web map with zoom controls, a legend, and interactive feature pop-ups.",
    module: "maps-components-portal",
    sourceUrl:
      "https://developers.arcgis.com/javascript/latest/tutorials/display-a-web-map/",
    load: () => import("../tutorials/s02/Tutorial"),
  },

  {
    id: "S03",
    title: "Using a View with components",
    description:
      "Build a GIS application using ArcGIS and Calcite components, access WebMap metadata through view events, and display dynamic navigation and loading states.",
    module: "maps-components-portal",
    sourceUrl:
      "https://developers.arcgis.com/javascript/latest/tutorials/using-view-with-components/",
    load: () => import("../tutorials/s03/Tutorial"),
  },
];

export function tutorialPath(id: TutorialId) {
  return `/tutorials/${id.toLowerCase()}`;
}

export function validateTutorialRegistry(tutorials: readonly Tutorial[]) {
  const ids = new Set<TutorialId>();

  for (const tutorial of tutorials) {
    if (ids.has(tutorial.id)) {
      throw new Error(`Duplicate tutorial ID ${tutorial.id}.`);
    }

    const module = learningModules.find(({ id }) => id === tutorial.module);
    if (!module?.tutorialIds.some((id) => id === tutorial.id)) {
      throw new Error(
        `Tutorial ${tutorial.id} is outside module ${tutorial.module}.`,
      );
    }

    ids.add(tutorial.id);
  }
}
