import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { DestinationDetail } from "./components/DestinationDetail";
import { Booking } from "./components/Booking";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "destination/:id", Component: DestinationDetail },
      { path: "booking", Component: Booking },
      { path: "*", Component: Home },
    ],
  },
]);
