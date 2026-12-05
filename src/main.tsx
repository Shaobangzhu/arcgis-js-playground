import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./styles/global.css";
import { createAppRoutes } from "./app/routes";
import { tutorialRegistry } from "./data/tutorialRegistry";

const router = createBrowserRouter(createAppRoutes(tutorialRegistry));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
