import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Landing from "./pages/landing";
import Authentication from "./pages/Authentication.jsx";
import Layout from "./pages/Layout.jsx";
import { AuthProvider } from "./contexts/Authcontext.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Landing />,
      },
      {
        path: "auth",
        element: <Authentication />,
      },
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
