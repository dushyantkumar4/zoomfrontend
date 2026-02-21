import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Landing from "./pages/landing";
import Authentication from "./pages/Authentication.jsx";
import Layout from "./pages/Layout.jsx";
import { AuthProvider } from "./contexts/Authcontext.jsx";
import VideoMeet from "./pages/VideoMeet.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/landing",
        element: <Landing />,
      },
      {
        path: "auth",
        element: <Authentication />,
      },
      {
        path:":url",
        element:<VideoMeet/>
      }
    ],
  },
]);

const App = () => {
  return (
    <div className="">
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </div>
  );
};

export default App;
