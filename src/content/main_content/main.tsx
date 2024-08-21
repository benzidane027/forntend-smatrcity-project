import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./dashboard/main";
import Admin from "./admin/main";
import {Solution} from "./solutions/main";
import Resource from "./resource/main";
import Location from "./location/locations"
import LocationMain from "./location/main";
//router.navigate(targetPath, options);


const router = createBrowserRouter([
  {
    path: "/",
    element: <div>vide</div>,
  },
  {
    path: "/dashboard",
    element: <Dashboard/>,
  },
  {
    path: "/admin",
    element: <Admin/>,
  },
  {
    path: "/solutions",
    element: <Solution/>,
  },
  {
    path: "/resource",
    element: <Resource/>,
  },
  {
    path: "/location",
    element: <Location/>,
  },
  {
    path: "/location/main",
    element: <LocationMain/>,
  },
]);

const Content: React.FC = () => {
  console.log('routerrrrrr');
  
  return <div className="main-pages"><RouterProvider router={router} /></div>;
};

export  {Content,router}
