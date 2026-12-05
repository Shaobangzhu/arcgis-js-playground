export const learningModules = [
  {
    id: "maps-components-portal",
    title: "Maps, Components, and Portal",
    tutorialIds: ["S02", "S03", "S04", "S05", "S06", "S13", "S38"],
  },
  {
    id: "cartography-query-editing",
    title: "Cartography, Query, and Editing",
    tutorialIds: ["S14", "S15", "S17", "S18", "S19", "S20"],
  },
  {
    id: "geocoding-geometry",
    title: "Geocoding and Geometry",
    tutorialIds: ["S23", "S24", "S34", "S35", "S37"],
  },
  {
    id: "authentication-3d",
    title: "Authentication and 3D",
    tutorialIds: ["S01", "S11"],
  },
  {
    id: "business-analyst",
    title: "Business Analyst",
    tutorialIds: ["S27", "S30", "S33"],
  },
] as const;

export type LearningModuleId = (typeof learningModules)[number]["id"];
export type TutorialId = (typeof learningModules)[number]["tutorialIds"][number];

export const plannedTutorialCount = learningModules.reduce(
  (total, module) => total + module.tutorialIds.length,
  0,
);
