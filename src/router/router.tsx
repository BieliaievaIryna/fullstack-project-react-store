import { createBrowserRouter } from "react-router";
import Layout from "../components/common/Layout";
import { routesConfig } from "./routes";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: routesConfig,
  }
])