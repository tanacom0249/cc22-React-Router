import { createBrowserRouter, Navigate } from "react-router";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Layout from "../components/Layout";
import ErrorPage from "../components/ErrorPage";
import User from "../pages/User";
import { postRoutes } from "./posts.router";

const login = false;

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "user/:id/:name",
        element: <User />,
      },
      postRoutes,
      { path: "redirect", element: <Navigate to={login ? "/" : "/404"} /> },
      { path: "*", element: <ErrorPage /> },
    ],
  },
  {
    basename:'//cc22-React-Router'
  },
]);

export default router;
