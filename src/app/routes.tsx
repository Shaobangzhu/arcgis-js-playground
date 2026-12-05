import { lazy, Suspense } from "react";
import { Outlet, type RouteObject } from "react-router-dom";
import { App } from "./App";
import { TutorialLayout } from "../components/TutorialLayout";
import { tutorialPath, validateTutorialRegistry, type Tutorial } from "../data/tutorialRegistry";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export function createAppRoutes(tutorials: readonly Tutorial[]): RouteObject[] {
  validateTutorialRegistry(tutorials);

  const tutorialRoutes = tutorials.map((tutorial): RouteObject => {
    const Implementation = lazy(tutorial.load);

    return {
      path: tutorialPath(tutorial.id),
      element: (
        <TutorialLayout tutorial={tutorial}>
          <Outlet />
        </TutorialLayout>
      ),
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<p role="status">Loading tutorial…</p>}>
              <Implementation />
            </Suspense>
          ),
          errorElement: (
            <p role="alert">The tutorial could not be displayed. Reload the page to try again.</p>
          ),
        },
      ],
    };
  });

  return [
    {
      path: "/",
      element: <App />,
      children: [
        { index: true, element: <HomePage tutorials={tutorials} /> },
        ...tutorialRoutes,
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ];
}
