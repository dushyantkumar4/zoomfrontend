import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Landing from "./pages/landing";
import Authentication from "./pages/Authentication.jsx";
import Layout from "./pages/Layout.jsx";
import { AuthProvider } from "./contexts/Authcontext.jsx";
// import VideoMeet from "./pages/VideoMeet.jsx";
import Lobby from "./screens/Lobby.jsx";
import SocketProvider from "./contexts/SocketProvider.jsx";
import Room from "./screens/Room.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path:"lobby",
        element:<Lobby/>
      },
      {
        path:"room/:roomid",
        element:<Room/>
      },
      {
        path: "landing",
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
      <SocketProvider>
        <RouterProvider router={router} />
      </SocketProvider>
    </div>
  );
};

export default App;
