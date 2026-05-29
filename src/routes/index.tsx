import {
   createBrowserRouter,
   createRoutesFromElements,
   Route,
   type RouteProps,
} from "react-router-dom";
import APP_PATHS from "../common/paths";
import HomePage from "../pages/home";
import ApplicationShellLayout from "../common/layout/shell";

const appRoutes: RouteProps[] = [
   {
      path: APP_PATHS.HOME,
      element: <HomePage />,
   },
];

const router = createBrowserRouter(
   createRoutesFromElements(
      <>
         <Route element={<ApplicationShellLayout />}>
            {appRoutes.map((route, i: number) => {
               return <Route {...route} key={i} />;
            })}
         </Route>
      </>,
   ),
);

export default router;
