import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
//router.navigate(targetPath, options);


const router = createBrowserRouter([
  {
    path: "/",
    element: <div>vide</div>,
  },
  {
    path: "/dashboard",
    element: <div>dashboard</div>,
  },
  {
    path: "/admin",
    element: <div>admin</div>,
  },
  {
    path: "/solutions",
    element: <div>solutions</div>,
  },
  {
    path: "/resource",
    element: <div>resource</div>,
  },
  {
    path: "/location",
    element: <div>location</div>,
  },
]);

const Content: React.FC = () => {

  return <div className="main-pages"><RouterProvider router={router} /></div>;
};

export  {Content,router}
