import { createBrowserRouter } from "react-router";
import Shell, { Home, Work, About, Experience, Study, Missing } from "./Pages";
import { RouteError } from "./Sections";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Shell,
    ErrorBoundary: RouteError,
    children: [
      { index: true, Component: Home },
      { path: "work", Component: Work },
      { path: "about", Component: About },
      { path: "experience", Component: Experience },
      { path: "projects/:slug", Component: Study },
      { path: "*", Component: Missing },
    ],
  },
]);
