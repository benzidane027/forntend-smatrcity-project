import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
//router.navigate(targetPath, options);


const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Hello world!</div>,
  },
  {
    path: "/1",
    element: <div>Hello 1!</div>,
  },
]);

const Content: React.FC = () => {

  return <div className="main-pages"><RouterProvider router={router} /></div>;
};

export  {Content,router}
