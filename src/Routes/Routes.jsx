import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import AppDetails from "../pages/AppDetails/AppDetails";
import AppNotFoundError from "../pages/Errors/AppNotFoundError";
import PageNotFoundError from "../pages/Errors/PageNotFoundError";
import Installation from "../pages/Installation/Installation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/appDetails/:id",
        Component: AppDetails,
      },
      {
        path: "/installation",
        Component: Installation,
      },
      {
        path: "/*",
        Component: PageNotFoundError,
      },
      {
        path: "/apps/*",
        Component: AppNotFoundError,
      },
    ],
  },
]);
