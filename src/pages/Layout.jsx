import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="flex flex-col">
      <div className="mb-20">
        <Navbar />
      </div>

      <Outlet />
    </div>
  );
};

export default Layout;
