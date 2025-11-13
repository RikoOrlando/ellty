import { lazy } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import { pagePath } from "../constants/pagePath";
const HomePage = lazy(() => import("@/pages/home"));
export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path={pagePath.home} element={<HomePage />} />
    </>
  )
);
