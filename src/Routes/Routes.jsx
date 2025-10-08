import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import MainLayouts from "../Layouts/MainLayouts";
import AppDetails from "../Pages/AppDetails";
import Installation from "../Pages/Installation";
import AllApps from "../Pages/AllApps";
import Error from "../Pages/Error";


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts />,
    // errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/all-apps",
        element: <AllApps />,
      },
      {
        path: "/installation",
        element: <Installation />,
      },

      {
        path: "/appDetails/:id",
        element: <AppDetails />,
        },
        {
            path: "*",
            element: <Error/>
      }
    ],
  },
]);

export default router
