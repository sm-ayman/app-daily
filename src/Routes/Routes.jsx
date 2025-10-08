import { createBrowserRouter } from "react-router";
import App from "../App";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        loader: () => fetch("/appData.json"),
        path: "/",
        Component: Home,
      },
    ],
  },
]);
